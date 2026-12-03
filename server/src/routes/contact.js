import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { appendLead, newLead } from '../leads.js';
import { validateContact } from '../validate.js';

/**
 * POST /api/contact
 *  - 201 { ok: true, id }                 solicitud recibida
 *  - 400 { ok: false, errors: {campo} }   validación
 *  - 429 { ok: false, errors: {form} }    demasiados envíos
 *  - 500 { ok: false, errors: {form} }    no se pudo guardar ni enviar
 */
export function contactRouter({ config, mailer, logger = console }) {
  const router = Router();

  const limiter = rateLimit({
    windowMs: config.rateLimit.windowMs,
    limit: config.rateLimit.contactMax,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_req, res) =>
      res.status(429).json({
        ok: false,
        errors: { form: 'Has enviado varias solicitudes seguidas. Intenta de nuevo en unos minutos o escríbenos por WhatsApp.' },
      }),
  });

  router.post('/', limiter, async (req, res) => {
    // Honeypot: los bots llenan este campo oculto; las personas no.
    // Respondemos "éxito" para no darles pistas, pero no guardamos nada.
    if (typeof req.body?.website === 'string' && req.body.website.trim() !== '') {
      return res.status(201).json({ ok: true });
    }

    const parsed = validateContact(req.body);
    if (!parsed.ok) return res.status(400).json({ ok: false, errors: parsed.errors });

    const lead = newLead(parsed.data);

    let stored = false;
    try {
      await appendLead(config.leadsFile, lead);
      stored = true;
    } catch (err) {
      logger.error('[contact] no se pudo guardar el lead:', err.message);
    }

    let emailed = false;
    if (mailer) {
      try {
        await mailer.send(lead);
        emailed = true;
      } catch (err) {
        logger.error('[contact] no se pudo enviar el correo:', err.message);
      }
    }

    if (!stored && !emailed) {
      return res.status(500).json({
        ok: false,
        errors: { form: 'No pudimos registrar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.' },
      });
    }

    logger.info(`[contact] lead ${lead.id} (guardado=${stored}, correo=${emailed})`);
    return res.status(201).json({ ok: true, id: lead.id });
  });

  return router;
}
