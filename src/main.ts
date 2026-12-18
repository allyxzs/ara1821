import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo, graficoSvg } from "./core.ts";
import { serve } from "./servidor.ts";
const TITLES: Record<string, string> = {
  en: "Camping Trip Planner", pt: "Planejador de Viagem de Camping", es: "Planificador de Viaje de Camping",
};
function show(r: ReturnType<typeof demo>, lang: string): void {
  console.log("ARA 1821 — " + (TITLES[lang] || TITLES.en) + " (demo, 2026-12-18)");
  for (const c of r.cards)
    console.log("- " + c.name.padEnd(24) + " " + c.score + (c.flags.length ? "  [" + c.flags.join(", ") + "]" : ""));
  console.log(r.summary.count + " options · best: " + r.summary.best + " · average score " + r.summary.avg_score);
}
const args = process.argv.slice(2);
let lang = "en";
const li = args.indexOf("--lang");
if (li >= 0) { lang = args[li + 1]; args.splice(li, 2); }
const cmd = args[0] || "demo";
if (cmd === "--version") console.log("ara1821 1.0.0");
else if (cmd === "demo") show(demo(), lang);
else if (cmd === "plan") show(analyze(JSON.parse(readFileSync(args[1], "utf-8"))), lang);
else if (cmd === "grafico") {
  const svg = graficoSvg();
  if (args[1]) writeFileSync(args[1], svg); else process.stdout.write(svg);
} else if (cmd === "serve") serve();
else { console.log("usage: ara1821 [demo|plan FILE|grafico [FILE]|serve|--version] [--lang en|pt|es]"); process.exit(2); }
