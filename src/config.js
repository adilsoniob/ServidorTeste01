export const config = {
  port: parseInt(process.env.PORT || "3000", 10),
  apiKey: process.env.WHATSAPP_API_KEY || process.env.API_KEY || "",
  clientId: process.env.WHATSAPP_CLIENT_ID || "vale-saude",
  logPrefix: process.env.LOG_PREFIX || "[whatsapp-svc]",
  sendTimeoutMs: parseInt(process.env.SEND_TIMEOUT_MS || "20000", 10),
  maxReconnectAttempts: parseInt(process.env.MAX_RECONNECT_ATTEMPTS || "5", 10),
  reconnectBaseDelayMs: parseInt(process.env.RECONNECT_BASE_DELAY_MS || "8000", 10),
  maxAccounts: parseInt(process.env.MAX_ACCOUNTS || "5", 10),
  dataDir: process.env.DATA_DIR || "/data",
  sessionFolder: process.env.SESSION_FOLDER || "/data/.wwebjs_auth",
  databaseUrl: process.env.DATABASE_URL || "",
};
