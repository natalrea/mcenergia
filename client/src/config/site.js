/**
 * Datos del negocio. Es el ÚNICO lugar que hay que editar para cambiar
 * teléfono, WhatsApp, correo o dirección en todo el sitio.
 *
 * Origen: encabezado de los reportes de servicio y "Carta de presentación ejecutiva" del cliente.
 * ⚠ Por confirmar con el cliente: la calle/número/C.P. de la dirección.
 *   La carta indica "Ciudad de México, Xochimilco"; los reportes antiguos solo decían
 *   "Cuautitlán Izcalli, Edomex" como lugar de emisión.
 */
export const site = {
  name: 'MC Energía Mecánica Caldera',
  shortName: 'MC Energía',
  tagline: 'La Energía del Movimiento…',
  url: 'https://emcenergia.com.mx',

  phone: { display: '55 6427 3184', tel: '+525564273184' },
  /** Segundo número, de gerencia (según la carta de presentación). */
  phoneGerencia: { display: '55 1868 3844', tel: '+525518683844' },

  /** Año de fundación (carta de presentación). */
  founded: 2021,

  /** Cobertura confirmada por el cliente. */
  coverage: 'CDMX, área metropolitana y sur del país',

  whatsapp: {
    // Formato internacional sin "+" ni espacios: 52 (México) + 10 dígitos.
    number: '525564273184',
    defaultMessage: 'Hola, me interesa cotizar un servicio de mantenimiento para mi caldera.',
  },

  email: 'gerencia@emcenergia.com.mx',

  address: {
    street: '', // p. ej. "Calle Ejemplo 123, Col. Centro" (se muestra solo si no está vacío)
    postalCode: '', // p. ej. "54700"
    locality: 'Xochimilco',
    region: 'Ciudad de México',
    country: 'México',
  },
};

/** Líneas de dirección listas para mostrar (omite las vacías). */
export function addressLines(a = site.address) {
  const cityLine = [a.postalCode, a.locality].filter(Boolean).join(' ');
  return [a.street, cityLine, [a.region, a.country].filter(Boolean).join(', ')].filter(Boolean);
}

/** Enlace de Google Maps basado en la dirección configurada. */
export function mapsUrl(a = site.address) {
  const query = [a.street, a.postalCode, a.locality, a.region, a.country].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function whatsappUrl(message = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
