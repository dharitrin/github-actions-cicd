const express = require("express");
const health = require("./routes/health");
const orders = require("./routes/orders");

function createApp() {
  const app = express();
  app.use(express.json());
  app.use(health);
  app.use(orders);
  return app;
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createApp().listen(port, () => console.log(`listening on ${port}`));
}

module.exports = { createApp };
