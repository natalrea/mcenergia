import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config.js';
import { buildEmail, createMailer } from '../src/mailer.js';
import { SERVICE_IDS, SERVICE_LABELS, validateContact } from '../src/validate.js';

const silent = { info() {}, error() {} };

const validBody = () => ({
  name: 'Ana Pérez',
  company: 'Hotel Demo',
  phone: '55 1234 5678',
  email: 'ana@example.com',
  service: 'preventivo-mensual',
  message: 'Necesito cotizar el mantenimiento mensual de dos calderas.',
  consent: true,
  website: '',
});

let tmp;
let server;
let base;
let leadsFile;

async function start({ mailer = null, env = {} } = {}) {
  tmp = await mkdtemp(path.join(tmpdir(), 'mc-test-'));
  leadsFile = path.join(tmp, 'leads.jsonl');
  const config = loadConfig({ LEADS_FILE: leadsFile, STATIC_DIR: path.join(tmp, 'nope'), ...env });
  const app = createApp({ config, mailer, logger: silent });
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
}

const post = (body, headers = {}) =>
  fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

const readLeads = async () => {
  try {
    return (await readFile(leadsFile, 'utf8')).trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
};

afterEach(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
    server = undefined;
  }
  if (tmp) {
    await rm(tmp, { recursive: true, force: true });
    tmp = undefined;
  }
});

describe('validateContact', () => {
  it('acepta un cuerpo válido y normaliza espacios', () => {
    const r = validateContact({ ...validBody(), name: '  Ana Pérez  ', email: ' ana@example.com ' });
    assert.equal(r.ok, true);
    assert.equal(r.data.name, 'Ana Pérez');
    assert.equal(r.data.email, 'ana@example.com');
  });

  it('reporta un error por campo en español', () => {
    const r = validateContact({ name: 'A', phone: 'abc', email: 'no-es-correo', message: 'corto', consent: false });
    assert.equal(r.ok, false);
    for (const field of ['name', 'phone', 'email', 'message', 'consent']) {
      assert.ok(r.errors[field], `falta error para ${field}`);
    }
  });

  it('rechaza servicios fuera de la lista y usa "otro" por defecto', () => {
    assert.equal(validateContact({ ...validBody(), service: 'hackeo' }).ok, false);
    const { service, ...rest } = validBody();
    assert.equal(validateContact(rest).data.service, 'otro');
  });

  it('acepta los campos opcionales del formulario y los normaliza', () => {
    const body = { ...validBody(), equipment: '  Honeywell M&M 21  ', calibration: 'si' };
    const r = validateContact(body);
    assert.equal(r.ok, true);
    assert.equal(r.data.equipment, 'Honeywell M&M 21');
    assert.equal(r.data.calibration, 'si');

    const empty = validateContact(validBody()).data;
    assert.equal(empty.equipment, '');
    assert.equal(empty.calibration, '');
    assert.equal(validateContact({ ...body, calibration: 'quizá' }).ok, false);
    assert.equal(validateContact({ ...body, equipment: 'x'.repeat(121) }).ok, false);
  });

  it('elimina caracteres de control pero conserva saltos de línea', () => {
    const r = validateContact({ ...validBody(), message: 'Hola\u0000 equipo\nnecesito cotización urgente' });
    assert.equal(r.ok, true);
    assert.equal(r.data.message, 'Hola equipo\nnecesito cotización urgente');
  });
});

describe('servicios del sitio y del servidor', () => {
  // content.js importa íconos de MUI, así que se lee como texto en vez de importarlo.
  const contentFile = fileURLToPath(new URL('../../client/src/config/content.js', import.meta.url));

  async function siteServices() {
    const src = await readFile(contentFile, 'utf8');
    const block = src.slice(src.indexOf('export const SERVICES = ['));
    const body = block.slice(0, block.indexOf('\n];'));
    const ids = [...body.matchAll(/^ {4}id: '([^']+)'/gm)].map((m) => m[1]);
    const titles = [...body.matchAll(/^ {4}title: '([^']+)'/gm)].map((m) => m[1]);
    return { ids, titles };
  }

  it('cada servicio de content.js está en SERVICE_IDS (y viceversa, salvo "otro")', async () => {
    const { ids } = await siteServices();
    assert.ok(ids.length >= 12, `se esperaban ≥12 servicios y se leyeron ${ids.length}`);
    assert.deepEqual([...ids].sort(), SERVICE_IDS.filter((id) => id !== 'otro').sort());
  });

  it('SERVICE_LABELS usa el mismo título que se ve en el sitio', async () => {
    const { ids, titles } = await siteServices();
    assert.equal(titles.length, ids.length);
    ids.forEach((id, i) => assert.equal(SERVICE_LABELS[id], titles[i], `título distinto para "${id}"`));
  });

  it('acepta los servicios nuevos en el formulario', () => {
    for (const service of ['correctivo', 'combustion', 'tableros', 'vapor', 'aislamiento', 'ingenieria']) {
      assert.equal(validateContact({ ...validBody(), service }).ok, true, service);
    }
  });
});

describe('POST /api/contact', () => {
  beforeEach(() => start());

  it('guarda la solicitud y responde 201', async () => {
    const res = await post(validBody());
    assert.equal(res.status, 201);
    const json = await res.json();
    assert.equal(json.ok, true);
    const leads = await readLeads();
    assert.equal(leads.length, 1);
    assert.equal(leads[0].id, json.id);
    assert.equal(leads[0].email, 'ana@example.com');
    assert.equal('website' in leads[0], false);
    assert.equal('consent' in leads[0], true);
  });

  it('responde 400 con errores por campo si es inválido', async () => {
    const res = await post({ ...validBody(), email: 'x', message: '' });
    assert.equal(res.status, 400);
    const json = await res.json();
    assert.equal(json.ok, false);
    assert.ok(json.errors.email);
    assert.ok(json.errors.message);
    assert.equal((await readLeads()).length, 0);
  });

  it('honeypot: simula éxito pero no guarda nada', async () => {
    const res = await post({ ...validBody(), website: 'http://spam.example' });
    assert.equal(res.status, 201);
    assert.equal((await readLeads()).length, 0);
  });

  it('rechaza JSON malformado con 400', async () => {
    const res = await post('{no es json');
    assert.equal(res.status, 400);
    assert.equal((await res.json()).ok, false);
  });

  it('rechaza cuerpos demasiado grandes con 413', async () => {
    const res = await post({ ...validBody(), message: 'x'.repeat(30_000) });
    assert.equal(res.status, 413);
  });

  it('/api/health responde ok y /api/desconocido 404', async () => {
    assert.deepEqual(await (await fetch(`${base}/api/health`)).json(), { ok: true });
    assert.equal((await fetch(`${base}/api/nada`)).status, 404);
  });

  it('envía cabeceras de seguridad (helmet) y oculta x-powered-by', async () => {
    const res = await fetch(`${base}/api/health`);
    assert.ok(res.headers.get('content-security-policy'));
    assert.equal(res.headers.get('x-powered-by'), null);
  });
});

describe('límite de envíos', () => {
  it('devuelve 429 al superar el máximo por IP', async () => {
    await start({ env: { CONTACT_RATE_MAX: '3' } });
    const statuses = [];
    for (let i = 0; i < 5; i++) statuses.push((await post(validBody())).status);
    assert.deepEqual(statuses, [201, 201, 201, 429, 429]);
  });
});

describe('correo', () => {
  it('envía el correo con reply-to al cliente y asunto sin saltos de línea', async () => {
    const sent = [];
    const mailer = createMailer(
      { smtp: null, contactTo: 'dueno@example.com', mailFrom: 'web@example.com' },
      { sendMail: async (m) => sent.push(m) },
    );
    await start({ mailer });
    const res = await post({ ...validBody(), name: 'Ana\r\nBcc: evil@example.com' });
    assert.equal(res.status, 201);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].to, 'dueno@example.com');
    assert.equal(sent[0].replyTo.address, 'ana@example.com');
    assert.doesNotMatch(sent[0].subject, /[\r\n]/);
    assert.match(sent[0].text, /Mantenimiento preventivo mensual/);
  });

  it('si el correo falla pero el respaldo funciona, igual responde 201', async () => {
    const mailer = createMailer(
      { smtp: null, contactTo: 'a@b.c', mailFrom: 'web@b.c' },
      {
        sendMail: async () => {
          throw new Error('SMTP caído');
        },
      },
    );
    await start({ mailer });
    const res = await post(validBody());
    assert.equal(res.status, 201);
    assert.equal((await readLeads()).length, 1);
  });

  it('si fallan correo Y respaldo responde 500', async () => {
    const mailer = createMailer(
      { smtp: null, contactTo: 'a@b.c', mailFrom: 'web@b.c' },
      {
        sendMail: async () => {
          throw new Error('SMTP caído');
        },
      },
    );
    // /dev/null no es un directorio => mkdir/appendFile fallan (ENOTDIR)
    await start({ mailer, env: { LEADS_FILE: '/dev/null/x/leads.jsonl' } });
    const res = await post(validBody());
    assert.equal(res.status, 500);
  });

  it('buildEmail no depende de HTML (solo texto plano)', () => {
    const m = buildEmail({ id: '1', name: 'A', company: '', phone: '1', email: 'a@b.co', service: 'otro', message: '<b>x</b>' }, { to: 't', from: 'f' });
    assert.equal(m.html, undefined);
    assert.match(m.text, /<b>x<\/b>/);
  });

  it('buildEmail incluye el equipo y la calibración cuando se capturan', () => {
    const lead = { ...validBody(), id: '2', equipment: 'McDonnell & Miller 21', calibration: 'no' };
    const m = buildEmail(lead, { to: 't', from: 'f' });
    assert.match(m.text, /Equipo:  McDonnell & Miller 21/);
    assert.match(m.text, /Calibración: No/);
  });
});
