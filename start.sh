#!/bin/bash
set -e

# Instala Chromium em runtime (evita cache de build)
if ! command -v chromium &> /dev/null; then
    echo "[startup] Instalando chromium..."
    apt-get update -qq
    apt-get install -y -qq chromium --no-install-recommends
    rm -rf /var/lib/apt/lists/*
    echo "[startup] Chromium instalado com sucesso."
fi

# Garante diretorio de dados persistente
mkdir -p /data/.wwebjs_auth

export PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
export PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

echo "[startup] Iniciando servidor WhatsApp..."
exec node src/index.js
