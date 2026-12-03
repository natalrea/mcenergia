import nodemailer from 'nodemailer';
import { SERVICE_LABELS } from './validate.js';

/** Evita inyección de cabeceras: ningún salto de línea en asuntos/nombres. */
const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ').trim();

export function buildEmail(lead, { to, from }) {
  const service = SERVICE_LABELS[lead.service] ?? lead.service;
  const lines = [
    'Nueva solicitud de cotización desde el sitio web',
    '',
    `Nombre:   ${oneLine(lead.name)}`,
    `Empresa:  ${oneLine(lead.company) || '—'}`,
    `Teléfono: ${oneLine(lead.phone)}`,
    `Correo:   ${oneLine(lead.email)}`,
    `Servicio: ${service}`,
    `Equipo:  ${oneLine(lead.equipment) || '—'}`,
    `Calibración: ${lead.calibration === 'si' ? 'Sí' : lead.calibration === 'no' ? 'No' : '—'}`,
    '',
    'Mensaje:',
    lead.message,
    '',
    `Folio: ${lead.id}`,
  ];

  return {
    from,
    to,
    replyTo: { name: oneLine(lead.name), address: lead.email },
    subject: `Cotización web: ${service} — ${oneLine(lead.name)}`.slice(0, 200),
    text: lines.join('\n'),
  };
}

/**
 * Devuelve `null` si no hay SMTP configurado (el lead igual queda guardado).
 * `transport` es inyectable para pruebas.
 */
export function createMailer(config, transport) {
  const tx =
    transport ??
    (config.smtp
      ? nodemailer.createTransport({
          ...config.smtp,
          // Que un SMTP lento no deje colgado el formulario del visitante.
          connectionTimeout: 10_000,
          greetingTimeout: 10_000,
          socketTimeout: 15_000,
        })
      : null);
  if (!tx) return null;

  return {
    async send(lead) {
      const message = buildEmail(lead, { to: config.contactTo, from: config.mailFrom });
      await tx.sendMail(message);
    },
  };
}
