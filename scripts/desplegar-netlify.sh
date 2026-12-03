#!/usr/bin/env bash
# Publica el sitio en Netlify (producción) desde esta PC.
# Requiere: Node.js 22, Netlify CLI autenticado y el proyecto "mcenergia" ya creado.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE="${NETLIFY_SITE:-mcenergia}"

if command -v netlify >/dev/null 2>&1; then
  NETLIFY=netlify
elif [[ -x "$HOME/.local/bin/netlify" ]]; then
  NETLIFY="$HOME/.local/bin/netlify"
else
  echo "Falta Netlify CLI. Instálalo con: npm install -g netlify-cli" >&2
  exit 1
fi

cd "$ROOT"

# 1. Compilar el frontend.
npm run build

# 2. Subir el build y la función de contacto.
# Netlify CLI detecta "monorepo" por los workspaces y pide elegir client/server
# cuando se ejecuta desde la raíz. El flag --cwd evita ese prompt, pero solo si
# el proceso no arranca ya en la raíz; por eso se invoca desde scripts/.
cd "$ROOT/scripts"
"$NETLIFY" deploy \
  --cwd "$ROOT" \
  --site "$SITE" \
  --prod \
  --no-build \
  --message "Despliegue $(date '+%Y-%m-%d %H:%M')"

# 3. Comprobar que el sitio responde.
URL="https://${SITE}.netlify.app"
if curl -fsS --max-time 15 -o /dev/null "$URL"; then
  echo "Publicado: $URL"
else
  echo "El despliegue terminó, pero $URL no respondió. Revisa el panel de Netlify." >&2
  exit 1
fi
