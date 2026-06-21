import { Router } from "express";

export const healthRouter = Router();

healthRouter.get("/", (req, res) => {
  const whatsapp = req.app.locals.whatsapp;
  const status = whatsapp?.getStatus();
  res.status(200).json({
    ok: !!whatsapp?.isReady(),
    status: status?.state || "offline",
    message: status?.message || "Servidor não inicializou.",
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});
