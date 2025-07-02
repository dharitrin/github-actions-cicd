const request = require("supertest");
const { createApp } = require("../src/app");

test("can create and list orders", async () => {
  const app = createApp();
  const created = await request(app).post("/orders").send({ sku: "A1", qty: 2 });
  expect(created.status).toBe(201);
  const list = await request(app).get("/orders");
  expect(list.body.length).toBeGreaterThan(0);
});
