import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

function keys(lang: string): Set<string> {
  const block = PAGE.match(new RegExp(lang + ":\\{([^}]*)\\}"))![1];
  return new Set([...block.matchAll(/'([A-Za-z_]+)':/g)].map((m) => m[1]));
}
test("i18n key parity en/pt/es", () => {
  const en = keys("en");
  assert.ok(en.size > 20);
  assert.deepEqual(keys("pt"), en);
  assert.deepEqual(keys("es"), en);
});
test("selector, storage, EN default", () => {
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1821-lang", "||'en'"])
    assert.ok(PAGE.includes(s), s);
});
test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(txt.includes(link), f + " " + link);
  }
});
