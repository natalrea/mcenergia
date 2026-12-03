import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { createContactHandler } from '../src/contactHandler.js';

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

const req = (body, { method = 'POST', headers = {} } = {}) =>
  new Request('https://example.test/api/contact', {
    method,
    headers: { 'content-type': 'application/json', ...headers },
    body: method === 'GET' ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });

const fakeMailer = () => {
  const sent = [];
  return { sent, send: async (lead) => void sent.push(lead) };
};

describe('Netlify function: contacto', () => {
  it('envía el correo y responde 201 con una solicitud válida', async () => {
    const mailer = fakeMailer();
    const res = await createContactHandler({ mailer, logger: silent })(req(validBody()));
    const data = await res.json();

    assert.equal(res.status, 201);
    assert.equal(data.ok, true);
    assert.equal(mailer.sent.length, 1);
    assert.equal(mailer.sent[0].email, 'ana@example.com');
    assert.equal(mailer.sent[0].id, data.id);
  });

  it('devuelve 400 con errores por campo si los datos son inválidos', async () => {
    const mailer = fakeMailer();
    const res = await createContactHandler({ mailer, logger: silent })(
      req({ ...validBody(), name: '', email: 'nope', consent: false }),
    );
    const data = await res.json();

    assert.equal(res.status, 400);
    assert.equal(data.ok, false);
    assert.ok(data.errors.name && data.errors.email && data.errors.consent);
    assert.equal(mailer.sent.length, 0);
  });

  it('honeypot: responde éxito pero no envía nada', async () => {
    const mailer = fakeMailer();
    const res = await createContactHandler({ mailer, logger: silent })(req({ ...validBody(), website: 'http://spam' }));

    assert.equal(res.status, 201);
    assert.equal(mailer.sent.length, 0);
  });

  it('sin SMTP responde 503 (no finge éxito)', async () => {
    const res = await createContactHandler({ mailer: null, logger: silent })(req(validBody()));
    const data = await res.json();

    assert.equal(res.status, 503);
    assert.equal(data.ok, false);
    assert.ok(data.errors.form);
  });

  it('si el correo falla responde 500', async () => {
    const mailer = { send: async () => Promise.reject(new Error('smtp caído')) };
    const res = await createContactHandler({ mailer, logger: silent })(req(validBody()));

    assert.equal(res.status, 500);
    assert.equal((await res.json()).ok, false);
  });

  it('rechaza JSON inválido, cuerpos enormes y métodos distintos de POST', async () => {
    const handler = createContactHandler({ mailer: fakeMailer(), logger: silent });

    assert.equal((await handler(req('{no es json'))).status, 400);
    assert.equal((await handler(req({ ...validBody(), message: 'x'.repeat(30_000) }))).status, 413);

    const get = await handler(req(null, { method: 'GET' }));
    assert.equal(get.status, 405);
    assert.equal(get.headers.get('allow'), 'POST');
  });
});
