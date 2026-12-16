// Matriz estructurada según RD 1215/1997, UNE 58451:2016 y NTP 713, 714, 715
const CHECKLIST_DATA = [
  {
    id: 1,
    area: "Puesto del Operador",
    item: "Asiento ergonómico y suspensión",
    criterio: "Fijación firme al bastidor. Sistema de suspensión, regulación horizontal y de peso operativos para absorber vibraciones. Giro a 30° operativo si aplica.",
    accion: "Ajustar o reparar antes de iniciar la marcha. Inmovilizar si carece de fijación.",
    critico: false
  },
  {
    id: 2,
    area: "Puesto del Operador",
    item: "Cinturón / Sistema de retención",
    criterio: "Cinturón de seguridad o sistema de retención equivalente en perfecto estado, con anclajes firmes y cierre funcional.",
    accion: "Cierre Crítico: Prohibido operar sin cinturón abrochado en carretillas con ROPS.",
    critico: true
  },
  {
    id: 3,
    area: "Puesto del Operador",
    item: "Limpieza y habitáculo",
    criterio: "Suelo y pedales libres de grasa, aceites, herramientas sueltas u objetos que puedan desplazarse y bloquear los mandos.",
    accion: "Retirar inmediatamente todo objeto suelto antes del encendido.",
    critico: false
  },
  {
    id: 4,
    area: "Puesto del Operador",
    item: "Manual de Instrucciones",
    criterio: "Presencia del manual original o traducido en el compartimento habilitado de la máquina.",
    accion: "Reponer la documentación técnica de a bordo.",
    critico: false
  },
  {
    id: 5,
    area: "Estructura y Protecciones",
    item: "Pórtico protector (FOPS / ROPS)",
    criterio: "Estructura resistente contra caída de objetos (FOPS) y vuelco (ROPS) sin deformaciones, fisuras ni soldaduras agrietadas.",
    accion: "Cierre Crítico: Parada inmediata ante daños estructurales en la cabina o pórtico.",
    critico: true
  },
  {
    id: 6,
    area: "Estructura y Protecciones",
    item: "Respaldo de apoyo de carga",
    criterio: "Placa portahorquillas trasera correctamente fijada para evitar el deslizamiento de bultos sobre el operador.",
    accion: "Instalar o apretar la fijación del respaldo de carga.",
    critico: false
  },
  {
    id: 7,
    area: "Estructura y Protecciones",
    item: "Placas de capacidad y marcado CE",
    criterio: "Marcado CE, placa de identificación del fabricante y gráfico de cargas admisibles legibles e indelebles.",
    accion: "Limpiar o sustituir placas ilegibles o ausentes.",
    critico: false
  },
  {
    id: 8,
    area: "Tren de Rodadura",
    item: "Neumáticos y bandas de rodadura",
    criterio: "Presión de hinchado adecuada (en neumáticos). Ausencia de grietas, ampollas, desprendimientos de caucho o desgastes desiguales.",
    accion: "Reemplazar cubierta defectuosa. Ajustar presión a especificación de fabricante.",
    critico: false
  },
  {
    id: 9,
    area: "Tren de Rodadura",
    item: "Llantas y fijación de ruedas",
    criterio: "Comprobación visual del apriete de las tuercas o tornillos de fijación de las ruedas y estado estructural de las llantas.",
    accion: "Apriete con llave dinamométrica antes del desplazamiento.",
    critico: false
  },
  {
    id: 10,
    area: "Órganos de Elevación",
    item: "Brazos de horquilla",
    criterio: "Ausencia de fisuras o grietas en el talón y soportes. Sin deformaciones permanentes. Desgaste en talón inferior al 10%.",
    accion: "Cierre Crítico: Sustituir horquillas con grietas o desgaste excesivo en talón.",
    critico: true
  },
  {
    id: 11,
    area: "Órganos de Elevación",
    item: "Cadenas de elevación",
    criterio: "Tensión uniforme en ambas cadenas, correcta lubricación, sin eslabones agrietados ni alargamiento superior al límite técnico.",
    accion: "Reajustar tensión o sustituir cadena por personal especializado.",
    critico: false
  },
  {
    id: 12,
    area: "Órganos de Elevación",
    item: "Mástil y carro portahorquillas",
    criterio: "Guías del mástil limpias y lubricadas. Rodillos sin holguras excesivas. Tope de seguridad final de carrera funcional.",
    accion: "Lubricar y corregir desajustes mecánicos.",
    critico: false
  },
  {
    id: 13,
    area: "Fluidos y Mantenimiento",
    item: "Estanqueidad de circuitos",
    criterio: "Ausencia total de fugas o goteos de aceite hidráulico, refrigerante, combustible o líquido de frenos bajo la carretilla.",
    accion: "Cierre Crítico: Inmovilizar si existen fugas activas en manguitos o racores.",
    critico: true
  },
  {
    id: 14,
    area: "Fluidos y Mantenimiento",
    item: "Niveles de fluidos",
    criterio: "Niveles correctos de aceite de motor, líquido de frenos, aceite hidráulico y refrigerante. Repostaje con motor parado.",
    accion: "Rellenar niveles según especificación técnica antes de operar.",
    critico: false
  },
  {
    id: 15,
    area: "Sistema Eléctrico",
    item: "Batería de tracción",
    criterio: "Conexiones de bornes limpias y aisladas. Nivel de electrólito adecuado. Cofre cerrado y fijación rígida de la batería.",
    accion: "Limpiar bornes, aislar conectores y completar electrólito con EPIs adecuados.",
    critico: false
  },
  {
    id: 16,
    area: "Dispositivos de Alarma",
    item: "Girofaro y alumbrado",
    criterio: "Girofaro luminoso en la zona superior del pórtico operativo durante la marcha. Luces de trabajo funcionales.",
    accion: "Cierre Crítico: Reparar el girofaro antes de operar en zonas de tráfico mixto.",
    critico: true
  },
  {
    id: 17,
    area: "Dispositivos de Alarma",
    item: "Claxon y avisador acústico",
    criterio: "Claxon acústico bi-tonal operativo y señal acústica discontinua de marcha atrás activada automáticamente.",
    accion: "Reparar el sistema de advertencia sonora de inmediato.",
    critico: false
  },
  {
    id: 18,
    area: "Sistemas de Control",
    item: "Frenos de servicio y estacionamiento",
    criterio: "Respuesta eficaz del freno de pie, freno en timón (si aplica) y bloqueo total del freno de estacionamiento mecánicamente accionado.",
    accion: "Cierre Crítico: Prohibida la marcha si el freno de servicio o mano fallan.",
    critico: true
  },
  {
    id: 19,
    area: "Sistemas de Control",
    item: "Mandos hidráulicos y dirección",
    criterio: "Retorno automático de palancas a posición neutra. Suavidad y precisión en el volante o timón de dirección.",
    accion: "Inmovilizar si existe agarrotamiento de palancas o holgura de dirección.",
    critico: false
  },
  {
    id: 20,
    area: "Sistemas de Control",
    item: "Parada de emergencia y hombre muerto",
    criterio: "Dispositivo de parada de emergencia independiente y pedal/interruptor de hombre muerto plenamente funcionales.",
    accion: "Cierre Crítico: Prohibida la utilización si falla la desconexión de emergencia.",
    critico: true
  }
];
