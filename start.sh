#!/bin/bash
# Instala Chromium em runtime se nao estiver presente
if ! command -v chromium &> /dev/null && ! command -v chromium-browser &> /dev/null && ! command -v google-chrome &> /dev/null && ! command -v google-chrome-stable &> /dev/null; then
    echo "[startup] Chromium nao encontrado, instalando via apt..."
    apt-get update -qq && apt-get install -y -qq chromium --no-install-recommends && rm -rf /var/lib/apt/lists/*
    export PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
fi

export PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
export PUPPETEER_EXECUTABLE_PATH=${PUPPETEER_EXECUTABLE_PATH:-$(command -v chromium || command -v chromium-browser || command -v google-chrome || command -v google-chrome-stable || echo "chromium")}

echo "[startup] Executando node src/index.js..."
exec node src/index.js
