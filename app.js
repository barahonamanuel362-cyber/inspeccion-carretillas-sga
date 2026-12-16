// Lógica principal de Inspección Operativa de Carretillas Elevadoras
let estadoChecks = {};
let firmaRealizada = false;

// Configuración opcional para envío directo en segundo plano (Formspree / EmailJS)
// Si dejas FORMSPREE_ENDPOINT vacío "", la app usará el cliente de correo del móvil (mailto:)
const CONFIG = {
  ENCARGADO_EMAIL: "carlosbarahona362@gmail.com",
  FORMSPREE_ENDPOINT: "" // Ej: "https://formspree.io/f/tu_codigo_aqui"
};

document.addEventListener("DOMContentLoaded", () => {
  const fechaInput = document.getElementById("inp-fecha");
  if (fechaInput) fechaInput.valueAsDate = new Date();

  const emailInput = document.getElementById("inp-email");
  if (emailInput) emailInput.value = CONFIG.ENCARGADO_EMAIL;

  renderChecklist();
  renderHistorial();
  initSignaturePad();
  updateConnectionStatus();

  window.addEventListener("online", updateConnectionStatus);
  window.addEventListener("offline", updateConnectionStatus);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});

function updateConnectionStatus() {
  const pill = document.getElementById("conn-status");
  if (!pill) return;
  if (navigator.onLine) {
    pill.textContent = "● En línea";
    pill.style.color = "#4ade80";
  } else {
    pill.textContent = "● Modo Offline";
    pill.style.color = "#fbbf24";
  }
}

function renderChecklist() {
  const container = document.getElementById("checklist-container");
  container.innerHTML = "";
  let currentArea = "";

  CHECKLIST_DATA.forEach((row, idx) => {
    if (row.area !== currentArea) {
      currentArea = row.area;
      const areaEl = document.createElement("div");
      areaEl.className = "area-title";
      areaEl.textContent = currentArea;
      container.appendChild(areaEl);
    }

    const val = estadoChecks[idx] || "";
    const div = document.createElement("div");
    div.className = "check-item" + (row.critico ? " critical-item" : "");
    div.innerHTML = `
      <div class="check-header">
        <span class="check-title">${row.id}. ${row.item}</span>
        ${row.critico ? '<span class="badge-crit">CIERRE CRÍTICO</span>' : ""}
      </div>
      <div class="check-desc">${row.criterio}</div>
      <div class="check-action"><strong>Acción obligatoria:</strong> ${row.accion}</div>
      <div class="btn-group">
        <button type="button" class="btn-opt ${val === "C" ? "active-C" : ""}" onclick="setEstado(${idx}, 'C')">C · Conforme</button>
        <button type="button" class="btn-opt ${val === "NC" ? "active-NC" : ""}" onclick="setEstado(${idx}, 'NC')">NC · No Conforme</button>
        <button type="button" class="btn-opt ${val === "NA" ? "active-NA" : ""}" onclick="setEstado(${idx}, 'NA')">NA</button>
      </div>
    `;
    container.appendChild(div);
  });

  actualizarProgreso();
  evaluarBloqueo();
}

function setEstado(idx, val) {
  estadoChecks[idx] = val;
  renderChecklist();
}

function marcarTodosConformes() {
  CHECKLIST_DATA.forEach((_, idx) => {
    if (!estadoChecks[idx]) {
      estadoChecks[idx] = "C";
    }
  });
  renderChecklist();
}

function reiniciarChecklist() {
  estadoChecks = {};
  limpiarFirma();
  document.getElementById("inp-obs").value = "";
  renderChecklist();
}

function actualizarProgreso() {
  const total = CHECKLIST_DATA.length;
  const completados = Object.keys(estadoChecks).length;
  const pct = Math.round((completados / total) * 100);
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("progress-label").textContent = `${completados} de ${total} verificados (${pct}%)`;
}

function evaluarBloqueo() {
  const fallosCriticos = CHECKLIST_DATA.filter((row, idx) => row.critico && estadoChecks[idx] === "NC");
  const alertEl = document.getElementById("critical-alert");
  if (fallosCriticos.length > 0) {
    alertEl.classList.add("visible");
  } else {
    alertEl.classList.remove("visible");
  }
  return fallosCriticos;
}

function construirParte() {
  const fecha = document.getElementById("inp-fecha").value;
  const turno = document.getElementById("inp-turno").value;
  const maquina = document.getElementById("inp-maquina").value.trim() || "Sin especificar";
  const horas = document.getElementById("inp-horas").value.trim() || "N/D";
  const operador = document.getElementById("inp-operador").value.trim() || "Sin especificar";
  const obs = document.getElementById("inp-obs").value.trim() || "Sin observaciones";
  const fallosCriticos = evaluarBloqueo();
  const bloqueada = fallosCriticos.length > 0;
  const totalCompletados = Object.keys(estadoChecks).length;

  let resumen = `INFORME DIARIO DE INSPECCIÓN PRE-JORNADA · CARRETILLA ELEVADORA\n`;
  resumen += `Normativa: RD 1215/1997 | UNE 58451:2016 | NTP 713, 714 y 715\n`;
  resumen += `=================================================================\n`;
  resumen += `Fecha: ${fecha} | Turno: ${turno}\n`;
  resumen += `Carretilla: ${maquina} | Horómetro inicio: ${horas} h\n`;
  resumen += `Operador autorizado: ${operador}\n`;
  resumen += `Verificaciones completadas: ${totalCompletados}/${CHECKLIST_DATA.length}\n`;
  resumen += `DICTAMEN OPERATIVO: ${bloqueada ? "⛔ INMOVILIZADA - FUERA DE USO POR AVERÍA CRÍTICA" : "✅ APTA PARA OPERAR"}\n`;

  if (bloqueada) {
    resumen += `\n⚠️ ÍTEMS DE CIERRE CRÍTICO EN NO CONFORMIDAD:\n`;
    fallosCriticos.forEach(f => {
      resumen += ` - [${f.id}] ${f.item}: ${f.accion}\n`;
    });
  }

  resumen += `\nDETALLE COMPLETO DEL CHECKLIST:\n`;
  CHECKLIST_DATA.forEach((row, idx) => {
    const st = estadoChecks[idx] || "SIN REVISAR";
    resumen += `${String(row.id).padStart(2, "0")}. [${st}] ${row.area} > ${row.item}\n`;
  });

  resumen += `\nObservaciones / Horómetro cierre: ${obs}\n`;
  resumen += `Firma digital operador: ${firmaRealizada ? "Registrada en dispositivo" : "No firmada"}\n`;

  return {
    fecha,
    turno,
    maquina,
    horas,
    operador,
    obs,
    bloqueada,
    fallosCriticos: fallosCriticos.map(f => f.item),
    checks: { ...estadoChecks },
    firma: firmaRealizada,
    texto: resumen
  };
}

function validarFormularioMinimo() {
  const maquina = document.getElementById("inp-maquina").value.trim();
  const operador = document.getElementById("inp-operador").value.trim();
  if (!maquina || !operador) {
    alert("Por favor, indica el ID/Matrícula de la carretilla y el nombre del operador antes de continuar.");
    return false;
  }
  return true;
}

function guardarYEnviar() {
  if (!validarFormularioMinimo()) return;
  const parte = construirParte();

  // 1. Guardar en historial local del móvil
  const historial = JSON.parse(localStorage.getItem("sga_inspecciones_carretillas") || "[]");
  historial.unshift(parte);
  localStorage.setItem("sga_inspecciones_carretillas", JSON.stringify(historial));
  renderHistorial();

  // 2. Enviar al correo del encargado
  const destinatario = document.getElementById("inp-email").value.trim() || CONFIG.ENCARGADO_EMAIL;
  const asunto = `[Inspección Carretilla] ${parte.maquina} | ${parte.fecha} (${parte.turno}) - ${parte.bloqueada ? "FUERA DE USO" : "APTA"}`;

  if (CONFIG.FORMSPREE_ENDPOINT && navigator.onLine) {
    fetch(CONFIG.FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        email: destinatario,
        subject: asunto,
        message: parte.texto
      })
    })
      .then(res => {
        if (res.ok) alert("Registro guardado y enviado automáticamente al correo del encargado.");
        else abrirClienteCorreo(destinatario, asunto, parte.texto);
      })
      .catch(() => abrirClienteCorreo(destinatario, asunto, parte.texto));
  } else {
    abrirClienteCorreo(destinatario, asunto, parte.texto);
  }
}

function abrirClienteCorreo(destinatario, asunto, cuerpo) {
  const mailtoUrl = `mailto:${encodeURIComponent(destinatario)}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  window.location.href = mailtoUrl;
}

function exportarCSV() {
  const historial = JSON.parse(localStorage.getItem("sga_inspecciones_carretillas") || "[]");
  if (!historial.length) {
    alert("No hay inspecciones guardadas para exportar.");
    return;
  }
  const cabeceras = ["Fecha", "Turno", "Carretilla", "Horometro", "Operador", "Dictamen", "Fallos_Criticos", "Observaciones"];
  const filas = historial.map(h => [
    h.fecha,
    h.turno,
    `"${h.maquina.replace(/"/g, '""')}"`,
    h.horas,
    `"${h.operador.replace(/"/g, '""')}"`,
    h.bloqueada ? "INMOVILIZADA" : "APTA",
    `"${(h.fallosCriticos || []).join("; ")}"`,
    `"${h.obs.replace(/"/g, '""')}"`
  ]);
  const csvContent = "\uFEFF" + [cabeceras.join(";"), ...filas.map(f => f.join(";"))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `registro_carretillas_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
}

function renderHistorial() {
  const historial = JSON.parse(localStorage.getItem("sga_inspecciones_carretillas") || "[]");
  const list = document.getElementById("historial-list");
  if (!historial.length) {
    list.innerHTML = '<p style="color:#64748b;font-size:0.85rem;">Aún no hay inspecciones registradas en este dispositivo.</p>';
    return;
  }
  list.innerHTML = historial.map((h, idx) => `
    <div class="history-card ${h.bloqueada ? "blocked" : ""}">
      <strong>${h.fecha} · Turno ${h.turno} · ${h.maquina}</strong><br/>
      Operador: ${h.operador} | Horómetro: ${h.horas} h<br/>
      Estado: <strong>${h.bloqueada ? "⛔ FUERA DE USO (Cierre Crítico)" : "✅ APTA PARA OPERAR"}</strong>
      <div style="margin-top:6px;">
        <button type="button" class="btn-mini" onclick="reenviarHistorial(${idx})">Reenviar por correo</button>
      </div>
    </div>
  `).join("");
}

function reenviarHistorial(idx) {
  const historial = JSON.parse(localStorage.getItem("sga_inspecciones_carretillas") || "[]");
  const parte = historial[idx];
  if (!parte) return;
  const destinatario = document.getElementById("inp-email").value.trim() || CONFIG.ENCARGADO_EMAIL;
  const asunto = `[Reenvío Inspección] ${parte.maquina} | ${parte.fecha} - ${parte.bloqueada ? "FUERA DE USO" : "APTA"}`;
  abrirClienteCorreo(destinatario, asunto, parte.texto);
}

function borrarHistorial() {
  if (confirm("¿Seguro que quieres borrar todo el historial local de este móvil?")) {
    localStorage.removeItem("sga_inspecciones_carretillas");
    renderHistorial();
  }
}

function switchTab(tabId, btn) {
  document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
  document.querySelectorAll("nav.bottom-nav button").forEach(b => b.classList.remove("active"));
  document.getElementById("tab-" + tabId).classList.add("active");
  btn.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Pad de firma táctil
function initSignaturePad() {
  const canvas = document.getElementById("sig-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let drawing = false;

  function resizeCanvas() {
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    canvas.width = canvas.offsetWidth * ratio;
    canvas.height = canvas.offsetHeight * ratio;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#0f172a";
  }

  resizeCanvas();

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches ? e.touches[0] : e;
    return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
  }

  function startDraw(e) {
    drawing = true;
    firmaRealizada = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function moveDraw(e) {
    if (!drawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }

  function endDraw() {
    drawing = false;
  }

  canvas.addEventListener("mousedown", startDraw);
  canvas.addEventListener("mousemove", moveDraw);
  window.addEventListener("mouseup", endDraw);

  canvas.addEventListener("touchstart", startDraw, { passive: false });
  canvas.addEventListener("touchmove", moveDraw, { passive: false });
  canvas.addEventListener("touchend", endDraw);
}

function limpiarFirma() {
  const canvas = document.getElementById("sig-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  firmaRealizada = false;
}
