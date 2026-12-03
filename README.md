# MC Energía Mecánica Caldera — Sitio web

Sitio web comercial (one‑page) para vender los servicios de mantenimiento, refacciones y pruebas de
seguridad de calderas. Diseño minimalista con **Material Design 3** (MUI) y la paleta tomada del logo.

- **Frontend:** React 19 + Vite + Material UI (`client/`)
- **Backend:** Node.js 22 + Express (`server/`) — API de contacto, correo y respaldo de solicitudes (se conserva para usos futuros; el sitio público ya no muestra formulario)
- **Hero:** fondo con un "mini tour de mantenimientos": 12 fotos reales (de los reportes y de la carta de presentación) que se alternan detrás del título (fundido cruzado, leyenda por parada, pausa, navegación por teclado y respeto a "reducir movimiento").
- **Conversión:** botón de WhatsApp (flotante + en hero, CTA y contacto), teléfono y correo con un toque.

## Cómo ejecutarlo

Requiere Node.js 22 o superior.

```bash
npm install

# Desarrollo (web en http://localhost:5173, API en :4000 con recarga automática)
npm run dev

# Producción: compila el frontend y lo sirve el mismo servidor Node
npm run build
npm start            # http://localhost:4000

# Pruebas del backend
npm test
```

## Qué editar

| Qué | Dónde |
| --- | --- |
| Teléfono, WhatsApp, correo, **dirección** | `client/src/config/site.js` (único lugar) |
| Textos: Conócenos (incluye trayectoria, REPSE y DC-3), servicios, beneficios del preventivo, FAQ, casos, proceso, antes/después | `ABOUT`, `WHY_MAINTENANCE`, `FAQ` y el resto de `client/src/config/content.js` |
| **Sectores, clientes, componentes y marcas** | `SECTORS`, `CLIENTS`, `PARTS`, `BRANDS` en `content.js` + logos en `client/public/img/clientes/` |
| **Mini tour del fondo del hero** (paradas, fotos y leyendas) | `TOUR` en `client/src/config/content.js` + fotos en `client/public/img/tour/` |
| Colores y formas | `client/src/theme.js` |
| Fotos y logo | `client/public/img/` |
| **Galería por servicio** (categorías y fotos) | `GALLERY` / `GALLERY_CATEGORIES` en `client/src/config/gallery.js` + `client/public/img/galeria/` |
| **Captura del plano** (sin datos del cliente) | `client/public/img/planos/isometrico-detalle.webp` |

> **Dirección:** la carta de presentación indica "Ciudad de México, Xochimilco" (los reportes antiguos solo decían
> "Cuautitlán Izcalli, Edomex" como lugar de emisión). Para mostrar la calle completa, llena `street` y
> `postalCode` en `site.js`; el enlace "Ver en Google Maps" se actualiza solo.
>
> **Servicios:** los `id` de `SERVICES` (`content.js`) deben existir en `SERVICE_IDS`/`SERVICE_LABELS` de
> `server/src/validate.js`; `npm test` lo verifica.

## Galería y fotos optimizadas

Las fotos del cliente se publican en **WebP**, nunca en su resolución original (los originales quedan fuera del repo, en `~/Descargas/recursos`):

- `client/public/img/tour/`: 12 fondos del hero a 1600×900. El componente solo descarga la foto actual, la anterior y la siguiente; ya no hay desenfoque.
- `client/public/img/galeria/<categoria>/`: miniaturas `thumb-*.webp` (≤ 640 px, ~80 KB) para la cuadrícula y `full-*.webp` (≤ 1400 px) que **solo se descargan al abrir el visor**. La galería muestra 6 fotos por categoría y carga más bajo demanda.
- `client/public/img/planos/isometrico-detalle.webp`: recorte de un isométrico de Revit. **No publicar el PDF original**: incluye el nombre del hotel, el ingeniero, fechas y número de proyecto.

Los textos alternativos son genéricos (por categoría de servicio) y no mencionan clientes.

## Contacto y API de respaldo

El sitio público **ya no muestra formulario**: la cotización se hace por WhatsApp (`site.whatsapp`). El servicio
`POST /api/contact` se conserva en el código para usos futuros; si se llegara a utilizar, valida los datos (Zod) y por cada solicitud válida:

1. **Siempre** la guarda en `server/data/leads.jsonl` (una línea JSON por solicitud) — así no se pierde un cliente
   aunque el correo falle o no esté configurado.
2. Si hay SMTP configurado, **envía un correo** a `CONTACT_TO` con `Reply-To` al cliente.

Para activar el correo: copia `server/.env.example` a `server/.env` y llena las variables `SMTP_*`
(con Gmail/Workspace usa una *contraseña de aplicación*).

Protecciones: límite de 5 envíos / 15 min por IP, campo trampa (honeypot) anti‑bots, tamaño máximo del cuerpo,
cabeceras de seguridad (`helmet`), correo en texto plano y asuntos sin saltos de línea (anti‑inyección de cabeceras).
Detrás de un proxy/hosting define `TRUST_PROXY=1` para que el límite use la IP real.

## Despliegue

El servidor Node entrega el sitio compilado y la API en el mismo puerto: basta `npm ci && npm run build && npm start`
(con las variables de entorno definidas) en cualquier hosting Node (VPS, Render, Railway, etc.) detrás de HTTPS.

### Publicar desde esta PC (túnel temporal, sin abrir puertos)

Con `cloudflared` instalado basta ejecutar:

```bash
./scripts/publicar.sh
```

El script compila el sitio, arranca el servidor en `:4000` si no está corriendo, abre un *Quick Tunnel* de
Cloudflare e imprime una URL `https://<nombre>.trycloudflare.com` accesible desde cualquier red. No requiere
cuenta ni configuración del router, y el PC sigue siendo el servidor.

- La URL es **temporal**: cambia cada vez que se reinicia el túnel (al apagar el PC o al volver a ejecutar el script).
  Si Cloudflare da de baja un túnel que sigue corriendo, el script lo detecta y abre uno nuevo.
- El PC debe permanecer **encendido y con internet** mientras se quiera publicar.
- Para una URL fija (por ejemplo `tu-dominio.com`) hace falta un túnel *named* con cuenta de Cloudflare y el dominio
  delegado en Cloudflare.
- Los logs quedan en `/tmp/opencode/mcenergia-server.log` y `/tmp/opencode/mcenergia-cloudflared.log`.

### Publicar en Netlify (URL fija)

El sitio también está publicado en **https://mcenergia.netlify.app** (proyecto `mcenergia`). Para subir cambios:

```bash
./scripts/desplegar-netlify.sh
```

El script compila el frontend, sube `client/dist` y la función `netlify/functions/contact.mjs`, y comprueba que la URL responda.
Las cabeceras y la caché salen de `netlify.toml`; el sitio no necesita el servidor Express para funcionar.

- La función de contacto usa las variables `SMTP_*`, `CONTACT_TO` y `MAIL_FROM` del panel de Netlify
  (Site configuration → Environment variables). Sin SMTP responde `503` para no perder solicitudes en silencio;
  hoy el sitio público no muestra formulario, así que solo aplica si se vuelve a activar.
- Para usar el dominio propio hay que apuntar `emcenergia.com.mx` a Netlify (hoy responde desde otro servidor)
  y actualizar el DNS en el registrador. El canonical y el sitemap ya usan ese dominio.
- El PC no necesita estar encendido: Netlify sirve una copia estática del build.

## Pendientes por confirmar con el cliente

- **Dirección completa** (calle, número, C.P.) — ver arriba. La ubicación ya es Xochimilco, CDMX, según la carta.
- **Logo en vector (SVG/AI/PDF).** El logo actual sale de la carta de presentación (JPEG de 768×512 px, fondo blanco)
  y se recortó a transparente; se verá aún más nítido con el archivo original.
- **Fotos de mayor resolución (resuelto).** El hero y la galería ya usan las fotos nuevas del cliente en WebP; el antes/después sigue con las imágenes de 2022 porque no hay equivalente nuevo de esas mismas escenas.
- **Nombres de clientes.** Los casos de "Trabajos recientes" describen solo el sector. Se publican los logotipos de los
  7 "clientes destacados" de la carta (`CLIENTS`); los de "en desarrollo" (prospectos) no. Los logotipos son de ≤ 360 px:
  conviene pedir los originales. Si algún cliente no quiere aparecer, bórralo de `CLIENTS`.
- **Fotos de la carta.** La diapositiva de "Sectores" usa imágenes de stock/generadas (una con marca de agua);
  no se usaron.
- **Aviso de privacidad:** el texto de `PrivacyDialog.jsx` es un resumen base; debe revisarlo el cliente o su asesor legal.
- **Dominio:** `emcenergia.com.mx` (membrete de los PDFs, confirmado en la carta) en `index.html`, `robots.txt` y `sitemap.xml`.
- **Cobertura:** confirmada por el cliente: `CDMX, área metropolitana y sur del país` (`site.coverage`). Se muestra en "Conócenos" y en los datos estructurados (`areaServed`). **Horarios:** siguen sin aparecer en los PDFs; no se publican.
