# Control Diario de Carretillas Elevadoras (PWA para GitHub)

Aplicación web progresiva (PWA) instalable en teléfonos **Android** y **iPhone** para el registro diario pre-jornada de carretillas elevadoras conforme al **RD 1215/1997**, **UNE 58451:2016** y **NTP 713, 714 y 715**.

## Despliegue rápido en GitHub (3 pasos)

1. **Crear repositorio:** Entra en [GitHub](https://github.com), crea un repositorio público llamado `inspeccion-carretillas-sga` y sube todos los archivos de esta carpeta respetando la estructura (`index.html`, `styles.css`, `app.js`, `checklist-data.js`, `manifest.json`, `sw.js` y la carpeta `assets/`).
2. **Activar GitHub Pages:** Ve a **Settings -> Pages**, selecciona la rama `main` y la carpeta `/ (root)`, y pulsa **Save**.
3. **Instalar en el móvil de los carretilleros:** Abre el enlace generado (`https://TU-USUARIO.github.io/inspeccion-carretillas-sga/`) en Chrome (Android) o Safari (iPhone) y selecciona **"Añadir a pantalla de inicio" / "Instalar aplicación"**.

## Personalización rápida

* **Flota de carretillas:** Edita la lista `<datalist id="flota-sugerencias">` dentro de `index.html` para poner las matrículas exactas de tu almacén.
* **Envío silencioso sin abrir app de correo:** Si deseas que los partes lleguen a `carlosbarahona362@gmail.com` sin abrir Gmail/Outlook en el móvil del operario, crea un formulario gratuito en [Formspree](https://formspree.io) y pega tu URL en la constante `FORMSPREE_ENDPOINT` al inicio de `app.js`.
