import { z } from 'zod';

/**
 * Debe coincidir con los `id` de client/src/config/content.js (SERVICES + "otro").
 */
export const SERVICE_IDS = [
  'preventivo-mensual',
  'mantenimiento-mayor',
  'refacciones',
  'controles-nivel',
  'pruebas-seguridad',
  'tren-gas',
  'correctivo',
  'combustion',
  'tableros',
  'vapor',
  'aislamiento',
  'ingenieria',
  'otro',
];

export const SERVICE_LABELS = {
  'preventivo-mensual': 'Mantenimiento preventivo mensual',
  'mantenimiento-mayor': 'Mantenimiento preventivo mayor',
  refacciones: 'Refacciones e instalación',
  'controles-nivel': 'Controles de nivel McDonnell & Miller',
  'pruebas-seguridad': 'Pruebas de seguridad',
  'tren-gas': 'Tren de gas y quemador',
  correctivo: 'Mantenimiento correctivo y rehabilitación',
  combustion: 'Carburación y análisis de gases',
  tableros: 'Tableros de control y sistemas eléctricos',
  vapor: 'Redes de vapor, hidroneumáticos y equipos secundarios',
  aislamiento: 'Aislamiento térmico',
  ingenieria: 'Ingeniería, diseño BIM y retiro de equipos',
  otro: 'Otro / No estoy seguro',
};

/** Quita caracteres de control (conserva saltos de línea y tabuladores). */
const stripControl = (s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
const text = () => z.string().transform((s) => stripControl(s).trim());

export const contactSchema = z.object({
  name: text().pipe(
    z
      .string()
      .min(2, 'Escribe tu nombre.')
      .max(100, 'El nombre es demasiado largo.'),
  ),
  company: text()
    .pipe(z.string().max(120, 'El nombre de la empresa es demasiado largo.'))
    .optional()
    .default(''),
  phone: text().pipe(
    z
      .string()
      .min(8, 'Escribe un teléfono válido (mínimo 8 dígitos).')
      .max(20, 'El teléfono es demasiado largo.')
      .regex(/^[0-9+()\-\s.]+$/, 'Usa solo números, espacios, + y guiones.')
      .refine((v) => v.replace(/\D/g, '').length >= 8, 'Escribe un teléfono válido (mínimo 8 dígitos).'),
  ),
  email: text().pipe(
    z
      .string()
      .max(160, 'El correo es demasiado largo.')
      .pipe(z.email('Escribe un correo válido.')),
  ),
  service: z.enum(SERVICE_IDS, 'Elige un servicio de la lista.').default('otro'),
  equipment: text()
    .pipe(z.string().max(120, 'El equipo es demasiado largo.'))
    .optional()
    .default(''),
  calibration: z.enum(['', 'si', 'no'], 'Elige una opción.').default(''),
  message: text().pipe(
    z
      .string()
      .min(10, 'Cuéntanos un poco más (mínimo 10 caracteres).')
      .max(2000, 'El mensaje no puede pasar de 2000 caracteres.'),
  ),
  consent: z.literal(true, 'Debes aceptar el aviso de privacidad.'),
});

/**
 * Valida el cuerpo de la petición.
 * @returns {{ok: true, data: object} | {ok: false, errors: Record<string,string>}}
 */
export function validateContact(body) {
  const result = contactSchema.safeParse(body ?? {});
  if (result.success) return { ok: true, data: result.data };

  const errors = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}
