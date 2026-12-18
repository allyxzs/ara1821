import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demo, gearReport, graficoSvg, siteFlags, siteScore, DEMO } from "../src/core.ts";

test("demo ranking and gear", () => {
  const r = demo();
  assert.equal(r.summary.count, 5);
  assert.equal(r.summary.best, "Lago Azul Camp");
  assert.equal(r.checklist.length, 8);
  const gear = gearReport(DEMO.gear);
  assert.deepEqual(gear.missing, ["navigation"]);
  assert.equal(gear.weight_g, 4780);
});
test("site score and flags", () => {
  const wild = DEMO.sites[1];
  assert.deepEqual(siteFlags(wild), ["no_water", "no_shade", "fire_ban", "permit_needed"]);
  assert.ok(siteScore(DEMO.sites[0]) > siteScore(wild));
});
test("analyze rejects empty sites", () => {
  assert.throws(() => analyze({ sites: [], gear: [] }));
});
test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("Lago Azul Camp"));
});
