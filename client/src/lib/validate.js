/**
 * Validación del formulario en el navegador. Es solo ayuda de usabilidad:
 * el servidor (server/src/validate.js) vuelve a validar todo.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^[0-9+()\-\s.]+$/;

const rules = {
  name: (v) => {
    const s = v.trim();
    if (s.length < 2) return 'Escribe tu nombre.';
    if (s.length > 100) return 'El nombre es demasiado largo.';
  },
  company: (v) => {
    if (v.trim().length > 120) return 'El nombre de la empresa es demasiado largo.';
  },
  phone: (v) => {
    const s = v.trim();
    if (!PHONE_CHARS_RE.test(s) && s) return 'Usa solo números, espacios, + y guiones.';
    if (s.replace(/\D/g, '').length < 8) return 'Escribe un teléfono válido (mínimo 8 dígitos).';
    if (s.length > 20) return 'El teléfono es demasiado largo.';
  },
  email: (v) => {
    const s = v.trim();
    if (!EMAIL_RE.test(s)) return 'Escribe un correo válido.';
    if (s.length > 160) return 'El correo es demasiado largo.';
  },
  equipment: (v) => {
    if (String(v).trim().length > 120) return 'El equipo es demasiado largo.';
  },
  calibration: (v) => {
    if (!['', 'si', 'no'].includes(v)) return 'Elige una opción.';
  },
  message: (v) => {
    const s = v.trim();
    if (s.length < 10) return 'Cuéntanos un poco más (mínimo 10 caracteres).';
    if (s.length > 2000) return 'El mensaje no puede pasar de 2000 caracteres.';
  },
  consent: (v) => {
    if (v !== true) return 'Debes aceptar el aviso de privacidad.';
  },
};

export function validateField(name, value) {
  return rules[name]?.(value);
}

export function validateAll(values) {
  const errors = {};
  for (const name of Object.keys(rules)) {
    const message = validateField(name, values[name]);
    if (message) errors[name] = message;
  }
  return errors;
}

/** Orden visual de los campos, para enfocar el primero con error. */
export const FIELD_ORDER = [
  'name',
  'company',
  'phone',
  'email',
  'service',
  'equipment',
  'calibration',
  'message',
  'consent',
];
