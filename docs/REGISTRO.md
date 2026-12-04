# Registro del GIAF con Google Sheets

El formulario de **/involucrate#registro** manda nombre, correo, celular, matrícula y facultad a una Google Sheet. Desde la hoja se manda el aviso por correo a todos cuando hay algo nuevo en la página.

## Configuración (una sola vez, unos 5 minutos)

1. Crea una Google Sheet nueva con la cuenta del GIAF y ponle nombre, por ejemplo **GIAF · Registros**.
2. Abre **Extensiones → Apps Script**.
3. Borra lo que aparezca, pega todo el contenido de `docs/registro-apps-script.gs` y guarda.
4. Revisa la constante `SITIO`, al inicio del código, y ponle la URL real de la página.
5. Da clic en **Implementar → Nueva implementación**, elige el tipo **Aplicación web** y configura:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
6. Da clic en **Implementar** y autoriza los permisos. Google advierte "app no verificada": entra a *Configuración avanzada → Ir a (proyecto)*.
7. Copia la **URL de la aplicación web**, la que termina en `/exec`.
8. Pégala en `src/data/config.ts`, en `REGISTRO_URL = '...'`, y haz push. Vercel la publica sola.
9. Recarga la hoja. Aparece el menú **GIAF**.

## Mandar un aviso de actualización

En la hoja usa **GIAF → Enviar aviso de actualización**, escribe el título y el link de la publicación y confirma. Cada registrado recibe un correo con botón.

- **Cupo:** una cuenta de Gmail normal manda unos 100 correos al día y una de Workspace, unos 1500. El script revisa el cupo antes de enviar.
- **Bajas:** si alguien responde "BAJA", escribe `baja` en su columna **Estado** y ya no le llega nada.
- **Correo repetido:** si alguien se registra dos veces con el mismo correo, su fila se actualiza en lugar de duplicarse.
- **Cambios al código:** si cambias el script, usa **Implementar → Gestionar implementaciones → Editar → Nueva versión**. Así la URL se mantiene.
