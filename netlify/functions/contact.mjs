import { loadConfig } from '../../server/src/config.js';
import { createContactHandler } from '../../server/src/contactHandler.js';
import { createMailer } from '../../server/src/mailer.js';

// Las variables SMTP_*, CONTACT_TO y MAIL_FROM se definen en Netlify (Site configuration → Environment variables).
const handler = createContactHandler({ mailer: createMailer(loadConfig(process.env)) });

export default (request) => handler(request);

export const config = {
  path: '/api/contact',
  // Equivale al límite de Express: 5 envíos por IP cada 15 minutos (responde 429).
  rateLimit: {
    windowLimit: 5,
    windowSize: 900,
    aggregateBy: ['ip', 'domain'],
  },
};
