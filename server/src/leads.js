import { randomUUID } from 'node:crypto';
import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

export function newLead(data) {
  return { id: randomUUID(), receivedAt: new Date().toISOString(), ...data };
}

/**
 * Guarda cada solicitud como una línea JSON (JSONL). Es el respaldo que evita
 * perder un cliente si el correo falla o aún no está configurado.
 */
export async function appendLead(file, lead) {
  await mkdir(path.dirname(file), { recursive: true });
  await appendFile(file, JSON.stringify(lead) + '\n', { encoding: 'utf8', mode: 0o600 });
}
