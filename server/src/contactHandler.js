import { newLead } from './leads.js';
import { validateContact } from './validate.js';

const MAX_BODY_BYTES = 20 * 1024; // igual que express.json({ limit: '20kb' })

const json = (status, body, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

const fail = (status, form, headers) => json(status, { ok: false, errors: { form } }, headers);

/**
 * Misma lógica que POST /api/contact de Express, pero con Request/Response estándar,
 * para correr como Netlify Function (sin disco persistente ni estado en memoria).
 *
 * Diferencias a propósito con el servidor Express:
 *  - El respaldo en `leads.jsonl` no existe (el disco de una función no persiste). El lead se
 *    envía por correo y además se escribe en el log de la función.
 *  - Sin SMTP configurado NO se responde "éxito": se avisa al visitante para que use WhatsApp,
 *    en vez de perder la solicitud en silencio.
 *  - El límite de envíos por IP lo aplica Netlify (ver `config.rateLimit` de la función).
 *
 * @param {{ mailer: {send(lead): Promise<void>} | null, logger?: Pick<Console,'info'|'error'> }} deps
 */
export function createContactHandler({ mailer, logger = console }) {
  return async function handleContact(request) {
    if (request.method !== 'POST') {
      return fail(405, 'Método no permitido.', { allow: 'POST' });
    }

    const declared = Number(request.headers.get('content-length'));
    if (declared > MAX_BODY_BYTES) return fail(413, 'Solicitud no válida.');

    let raw;
    try {
      raw = await request.text();
    } catch {
      return fail(400, 'Solicitud no válida.');
    }
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return fail(413, 'Solicitud no válida.');

    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return fail(400, 'Solicitud no válida.');
    }

    // Honeypot: los bots llenan este campo oculto; las personas no. Respondemos "éxito" sin guardar.
    if (typeof body?.website === 'string' && body.website.trim() !== '') {
      return json(201, { ok: true });
    }

    const parsed = validateContact(body);
    if (!parsed.ok) return json(400, { ok: false, errors: parsed.errors });

    if (!mailer) {
      logger.error('[contact] SMTP no configurado: la solicitud NO se pudo entregar por correo.');
      return fail(503, 'Por ahora no podemos recibir solicitudes por este formulario. Escríbenos por WhatsApp o llámanos.');
    }

    const lead = newLead(parsed.data);

    // Respaldo en el log de la función (Netlify → Logs) por si el correo falla.
    logger.info('[contact] lead', JSON.stringify(lead));

    try {
      await mailer.send(lead);
    } catch (err) {
      logger.error('[contact] no se pudo enviar el correo:', err.message);
      return fail(500, 'No pudimos registrar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.');
    }

    return json(201, { ok: true, id: lead.id });
  };
}
