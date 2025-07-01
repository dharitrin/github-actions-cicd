const { Router } = require("express");
const router = Router();
const orders = new Map();
let seq = 1;

router.get("/orders", (_req, res) => res.json([...orders.values()]));
router.post("/orders", (req, res) => {
  const order = { id: seq++, ...req.body };
  orders.set(order.id, order);
  res.status(201).json(order);
});

module.exports = router;
