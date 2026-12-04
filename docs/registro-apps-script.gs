/**
 * GIAF · Registro y avisos por correo
 * Pega este código en Extensiones → Apps Script de tu Google Sheet (ver docs/REGISTRO.md).
 *
 * - doPost: recibe el formulario de la página y guarda/actualiza la fila (sin duplicar correos).
 * - Menú "GIAF" en la hoja → "Enviar aviso de actualización": manda un correo a todos los registrados.
 * - Quien responda BAJA se marca a mano poniendo "baja" en la columna Estado.
 */
const HOJA = 'Registros';
const ENCABEZADOS = ['Fecha', 'Nombre', 'Correo', 'Celular', 'Matrícula', 'Facultad', 'Estado'];
const SITIO = 'https://giaf.uanl.mx'; // ← cámbiala si la página vive en otra URL (p. ej. la de Vercel)

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(HOJA);
  if (!sh) { sh = ss.insertSheet(HOJA); sh.appendRow(ENCABEZADOS); sh.setFrozenRows(1); }
  return sh;
}

function limpio_(v, max) { return String(v || '').replace(/[<>]/g, '').trim().slice(0, max); }

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.sitio) return ok_();                      // bot (campo trampa)
  const correo = limpio_(p.correo, 120).toLowerCase();
  const nombre = limpio_(p.nombre, 120);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo) || nombre.length < 3 || !p.consent) return ok_();
  // Evita fórmulas inyectadas en la hoja
  const fila = [new Date(), nombre, correo, limpio_(p.celular, 20), limpio_(p.matricula, 10), limpio_(p.facultad, 20), 'activo']
    .map(v => (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v);

  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = hoja_();
    const correos = sh.getRange(2, 3, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map(r => String(r[0]).toLowerCase());
    const i = correos.indexOf(correo);
    if (i >= 0) sh.getRange(i + 2, 1, 1, fila.length).setValues([fila]);
    else { sh.appendRow(fila); bienvenida_(nombre, correo); }
  } finally { lock.releaseLock(); }
  return ok_();
}

function ok_() { return ContentService.createTextOutput('ok'); }

function bienvenida_(nombre, correo) {
  MailApp.sendEmail({
    to: correo,
    subject: '¡Bienvenido(a) al GIAF!',
    htmlBody: plantilla_('¡Ya estás registrado(a)!',
      `Hola ${nombre.split(' ')[0]}, gracias por sumarte. Te avisaremos por aquí cada vez que publiquemos algo nuevo en la página del GIAF.`,
      SITIO, 'Visitar la página'),
    name: 'GIAF UANL',
  });
}

function plantilla_(titulo, texto, link, boton) {
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#0c1f3f">
    <div style="background:#0c1f3f;color:#fff;padding:22px 26px;border-radius:14px 14px 0 0;font-weight:700;letter-spacing:.12em">GIAF · UANL</div>
    <div style="border:1px solid #dfe6f3;border-top:0;padding:26px;border-radius:0 0 14px 14px">
      <h2 style="margin:0 0 12px">${titulo}</h2><p style="line-height:1.6;color:#41506e">${texto}</p>
      <p style="margin:24px 0"><a href="${link}" style="background:#1a4fa0;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:700">${boton} →</a></p>
      <p style="font-size:12px;color:#8a96ad">Recibes este correo porque te registraste en la página del GIAF. Responde BAJA para dejar de recibirlos.</p>
    </div></div>`;
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('GIAF').addItem('Enviar aviso de actualización', 'enviarAviso').addToUi();
}

function enviarAviso() {
  const ui = SpreadsheetApp.getUi();
  const t = ui.prompt('Aviso de actualización', 'Título (ej. Nueva capacitación: Citas y Referencias):', ui.ButtonSet.OK_CANCEL);
  if (t.getSelectedButton() !== ui.Button.OK || !t.getResponseText().trim()) return;
  const l = ui.prompt('Link', 'Link a la publicación (deja vacío para la página principal):', ui.ButtonSet.OK_CANCEL);
  if (l.getSelectedButton() !== ui.Button.OK) return;
  const titulo = limpio_(t.getResponseText(), 140);
  const link = l.getResponseText().trim() || SITIO;

  const filas = hoja_().getDataRange().getValues().slice(1).filter(r => r[2] && String(r[6]).toLowerCase() !== 'baja');
  const cupo = MailApp.getRemainingDailyQuota();
  if (filas.length > cupo) { ui.alert(`Hay ${filas.length} registrados pero hoy solo quedan ${cupo} correos de cupo. Intenta mañana.`); return; }
  if (ui.alert(`Se enviará "${titulo}" a ${filas.length} personas. ¿Continuar?`, ui.ButtonSet.YES_NO) !== ui.Button.YES) return;

  filas.forEach(r => MailApp.sendEmail({
    to: r[2], name: 'GIAF UANL', subject: `Nuevo en el GIAF: ${titulo}`,
    htmlBody: plantilla_(titulo, `Hola ${String(r[1]).split(' ')[0]}, acabamos de publicar algo nuevo en la página del GIAF.`, link, 'Verlo ahora'),
  }));
  ui.alert(`Listo: aviso enviado a ${filas.length} personas.`);
}
