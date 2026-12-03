/**
 * Envía el formulario de contacto al backend.
 * @returns {Promise<{ok: true} | {ok: false, errors: Record<string,string>}>}
 */
export async function postContact(values) {
  const payload = {
    name: values.name,
    company: values.company,
    phone: values.phone,
    email: values.email,
    service: values.service || 'otro',
    message: values.message,
    consent: values.consent === true,
    website: values.website, // honeypot
  };

  let res;
  try {
    res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    return {
      ok: false,
      errors: { form: 'No pudimos conectarnos. Revisa tu internet e inténtalo de nuevo, o escríbenos por WhatsApp.' },
    };
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* respuesta sin JSON (p. ej. error del proxy) */
  }

  if (res.ok && data?.ok) return { ok: true };

  return {
    ok: false,
    errors: data?.errors ?? { form: 'Ocurrió un error inesperado. Inténtalo de nuevo o escríbenos por WhatsApp.' },
  };
}
