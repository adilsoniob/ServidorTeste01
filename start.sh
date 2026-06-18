#!/bin/bash
set -e

# Instala Chromium se nao existir (runtime, nao build)
if ! command -v chromium &> /dev/null && ! command -v chromium-browser &> /dev/null; then
    echo "[startup] Instalando chromium..."
    apt-get update -qq && apt-get install -y -qq chromium --no-install-recommends && rm -rf /var/lib/apt/lists/*
    echo "[startup] Chromium instalado."
fi

export PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
export PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

echo "[startup] Iniciando servidor..."
exec node src/index.js
