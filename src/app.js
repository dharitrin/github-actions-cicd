const express = require("express");

function createApp() {
  const app = express();
  app.use(express.json());
  return app;
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createApp().listen(port, () => console.log(`listening on ${port}`));
}

module.exports = { createApp };
