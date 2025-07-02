const request = require("supertest");
const { createApp } = require("../src/app");

test("GET /healthz returns ok", async () => {
  const res = await request(createApp()).get("/healthz");
  expect(res.status).toBe(200);
  expect(res.body.status).toBe("ok");
});
