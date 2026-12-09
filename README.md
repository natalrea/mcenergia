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




