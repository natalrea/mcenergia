import { existsSync } from 'node:fs';
import path from 'node:path';
import compression from 'compression';
import express from 'express';
import helmet from 'helmet';
import { contactRouter } from './routes/contact.js';

/**
 * Construye la app de Express. `mailer` es opcional (null = solo guarda leads).
 */
export function createApp({ config, mailer = null, logger = console }) {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', config.trustProxy);

  app.use(helmet());
  app.use(compression());
  app.use(express.json({ limit: '20kb' }));

  app.get('/api/health', (_req, res) => res.json({ ok: true }));
  app.use('/api/contact', contactRouter({ config, mailer, logger }));
  app.use('/api', (_req, res) => res.status(404).json({ ok: false, errors: { form: 'Recurso no encontrado.' } }));

  // En producción, el mismo servidor entrega el build de React.
  const indexHtml = path.join(config.staticDir, 'index.html');
  if (existsSync(indexHtml)) {
    app.use(
      express.static(config.staticDir, {
        index: false,
        maxAge: '1h',
        setHeaders(res, filePath) {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable'); // archivos con hash
          }
        },
      }),
    );
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(indexHtml);
    });
  }

  // Manejo de errores (JSON inválido, cuerpo demasiado grande, etc.)
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    const status = err.status && err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) logger.error('[server]', err);
    res.status(status).json({
      ok: false,
      errors: { form: status === 500 ? 'Error interno del servidor.' : 'Solicitud no válida.' },
    });
  });

  return app;
}
