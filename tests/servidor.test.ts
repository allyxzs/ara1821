import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo and plan endpoints", async () => {
  const server = makeServer();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const port = (server.address() as { port: number }).port;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1821", porta: 18210 });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json();
    assert.equal(demo.summary.best, "Lago Azul Camp");
    const plan = await (await fetch("http://127.0.0.1:" + port + "/api/plan", {
      method: "POST", body: JSON.stringify({ sites: [{ name: "Solo", fee: 10, water: true, shade: true, trail_km: 1, fire: true, permit: false }], gear: [] }),
    })).json();
    assert.equal(plan.summary.best, "Solo");
  } finally { server.close(); }
});
