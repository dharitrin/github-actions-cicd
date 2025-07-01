const { Router } = require("express");
const router = Router();
router.get("/healthz", (_req, res) => res.json({ status: "ok" }));
router.get("/readyz", (_req, res) => res.json({ status: "ready" }));
module.exports = router;
