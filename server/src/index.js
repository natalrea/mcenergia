import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConfig } from './config.js';
import { createApp } from './app.js';
import { createMailer } from './mailer.js';

// Carga server/.env si existe (las variables ya definidas en el entorno tienen prioridad).
// Se hace aquí y no con --env-file-if-exists porque `node --watch` falla si el archivo no existe.
try {
  process.loadEnvFile(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env'));
} catch (err) {
  if (err.code !== 'ENOENT') throw err;
}

const config = loadConfig();
const mailer = createMailer(config);
const app = createApp({ config, mailer });

const server = app.listen(config.port, () => {
  console.log(`API lista en http://localhost:${config.port}`);
  console.log(
    mailer
      ? `Correo: SMTP ${config.smtp.host} → ${config.contactTo}`
      : 'Correo: SIN configurar (las solicitudes se guardan solo en ' + config.leadsFile + ')',
  );
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
