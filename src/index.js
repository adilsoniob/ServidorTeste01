// Configura Puppeteer/Chromium antes de qualquer import
process.env.PUPPETEER_SKIP_CHROMIUM_DOWNLOAD = "true";
process.env.PUPPETEER_EXECUTABLE_PATH = process.env.PUPPETEER_EXECUTABLE_PATH || "chromium";

import http from "node:http";
import { Server as SocketIOServer } from "socket.io";

import { config } from "./config.js";
import { log } from "./logger.js";
import { createApp } from "./app.js";
import { WhatsAppService } from "./services/whatsapp.js";
import { Storage } from "./services/storage.js";

if (!config.apiKey) {
  log.error("WHATSAPP_API_KEY não configurada. Saindo.");
  process.exit(1);
}

const storage = new Storage();
const whatsapp = new WhatsAppService(null, storage);
const app = createApp(whatsapp);
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
  pingTimeout: 30000,
  pingInterval: 25000,
});

// Compartilha o io com o serviço para emitir eventos de QR/conexão
whatsapp.io = io;

server.listen(config.port, () => {
  log.info("WhatsApp Server iniciado", {
    port: config.port,
    qrPage: `http://localhost:${config.port}/`,
    painel: `http://localhost:${config.port}/admin`,
    health: `http://localhost:${config.port}/health`,
  });
  // Inicia apenas a conta 0 automaticamente.
  // As demais contas (1-4) são iniciadas sob demanda pelo painel.
  whatsapp.accounts[0]?.initialize()?.catch((err) =>
    log.error("Falha na inicialização da conta 0", { error: err.message })
  );
});

// Graceful shutdown
let shuttingDown = false;
function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  log.info(`Sinal ${signal} recebido, encerrando...`);
  server.close(() => log.info("HTTP server fechado"));
  whatsapp.destroy();
  setTimeout(() => process.exit(0), 10000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("unhandledRejection", (r) => log.error("unhandledRejection", { reason: String(r) }));
process.on("uncaughtException", (e) => log.error("uncaughtException", { error: e.message }));
