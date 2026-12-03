#!/usr/bin/env bash
# Publica el sitio en internet usando este PC como servidor.
# Requiere Node.js 22 y cloudflared instalado en ~/.local/bin (o en el PATH).
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LOG_DIR="${TMPDIR:-/tmp}/opencode"
mkdir -p "$LOG_DIR"

SERVER_LOG="$LOG_DIR/mcenergia-server.log"
TUNNEL_LOG="$LOG_DIR/mcenergia-cloudflared.log"

cd "$ROOT"

# 1. Compilar siempre, para publicar los últimos cambios.
npm run build

# 2. Servidor Node (entrega el sitio y la API en :4000).
if ! curl -fsS http://127.0.0.1:4000/api/health >/dev/null 2>&1; then
  # setsid separa el proceso de la sesión del script para que siga vivo al terminar.
  setsid nohup npm start >"$SERVER_LOG" 2>&1 </dev/null &
  for _ in $(seq 1 20); do
    curl -fsS http://127.0.0.1:4000/api/health >/dev/null 2>&1 && break
    sleep 1
  done
fi

# 3. Túnel de Cloudflare: expone :4000 a internet sin abrir puertos en el router.
# Si el proceso sigue vivo pero el hostname ya no responde (Cloudflare caducó el
# túnel temporal), se descarta y se abre uno nuevo.
old_url="$(grep -o 'https://[a-zA-Z0-9-]*\.trycloudflare\.com' "$TUNNEL_LOG" 2>/dev/null | head -1 || true)"
if [[ -n "$old_url" ]] && curl -fsS --max-time 10 "$old_url/api/health" >/dev/null 2>&1; then
  url="$old_url"
else
  pkill -f 'cloudflared tunnel .*127\.0\.0\.1:4000' 2>/dev/null || true
  sleep 1
  : >"$TUNNEL_LOG"
  setsid nohup cloudflared tunnel --no-autoupdate --url http://127.0.0.1:4000 >"$TUNNEL_LOG" 2>&1 </dev/null &

  # Esperar a que Cloudflare asigne la URL pública.
  url=""
  for _ in $(seq 1 30); do
    url="$(grep -o 'https://[a-zA-Z0-9-]*\.trycloudflare\.com' "$TUNNEL_LOG" | head -1 || true)"
    [[ -n "$url" ]] && break
    sleep 1
  done
fi

if [[ -z "$url" ]] || ! curl -fsS --max-time 15 "$url/api/health" >/dev/null 2>&1; then
  echo "No se pudo publicar. Revisa $TUNNEL_LOG" >&2
  exit 1
fi

echo "Sitio público: $url"
echo "Servidor: $SERVER_LOG"
echo "Túnel:     $TUNNEL_LOG"
echo "Mantén el PC encendido. La URL cambia cada vez que se reinicia el túnel."
