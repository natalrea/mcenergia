import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const serverRoot = path.resolve(here, '..');

/** Express acepta boolean, número de saltos o una lista/alias ("loopback"). */
function parseTrustProxy(value) {
  if (value === undefined || value === '') return false;
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (/^\d+$/.test(value)) return Number(value);
  return value;
}

/**
 * Toda la configuración viene de variables de entorno (ver .env.example).
 * Se recibe `env` como parámetro para poder probarla sin tocar process.env.
 */
export function loadConfig(env = process.env) {
  const smtpHost = env.SMTP_HOST?.trim();

  return {
    port: Number(env.PORT) || 4000,
    trustProxy: parseTrustProxy(env.TRUST_PROXY),
    staticDir: path.resolve(serverRoot, env.STATIC_DIR || '../client/dist'),
    leadsFile: path.resolve(serverRoot, env.LEADS_FILE || 'data/leads.jsonl'),
    contactTo: env.CONTACT_TO?.trim() || 'gerencia@emcenergia.com.mx',
    mailFrom: env.MAIL_FROM?.trim() || env.SMTP_USER?.trim() || '',
    smtp: smtpHost
      ? {
          host: smtpHost,
          port: Number(env.SMTP_PORT) || 587,
          secure: env.SMTP_SECURE === 'true',
          auth: env.SMTP_USER
            ? { user: env.SMTP_USER, pass: env.SMTP_PASS ?? '' }
            : undefined,
        }
      : null,
    rateLimit: {
      windowMs: 15 * 60 * 1000,
      contactMax: Number(env.CONTACT_RATE_MAX) || 5,
    },
  };
}
