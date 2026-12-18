// ARA 1821 Camping Trip Planner core: site score, gear completeness, LNT readiness.
export interface Site { name: string; fee: number; water: boolean; shade: boolean; trail_km: number; fire: boolean; permit: boolean; }
export interface Gear { name: string; category: string; weight_g: number; packed: boolean; }
export interface TripInput { sites: Site[]; gear: Gear[]; }
export const ESSENTIAL = ["shelter", "sleep", "water", "food", "safety", "navigation"];
export const LNT = ["lnt_bag", "lnt_soap"];
export const DEMO: TripInput = {
  "sites": [
    {
      "name": "Lago Azul Camp",
      "fee": 40,
      "water": true,
      "shade": true,
      "trail_km": 0.4,
      "fire": true,
      "permit": false
    },
    {
      "name": "Serra Alta Wild",
      "fee": 0,
      "water": false,
      "shade": false,
      "trail_km": 6.0,
      "fire": false,
      "permit": true
    },
    {
      "name": "Pinheiral Family Camp",
      "fee": 65,
      "water": true,
      "shade": true,
      "trail_km": 1.2,
      "fire": true,
      "permit": false
    },
    {
      "name": "Rio Claro Eco",
      "fee": 30,
      "water": true,
      "shade": true,
      "trail_km": 2.0,
      "fire": false,
      "permit": true
    },
    {
      "name": "Dunas do Vento",
      "fee": 25,
      "water": false,
      "shade": false,
      "trail_km": 3.5,
      "fire": true,
      "permit": false
    }
  ],
  "gear": [
    {
      "name": "2-person tent",
      "category": "shelter",
      "weight_g": 2100,
      "packed": true
    },
    {
      "name": "Sleeping bag 5C",
      "category": "sleep",
      "weight_g": 1100,
      "packed": true
    },
    {
      "name": "Sleeping pad",
      "category": "sleep",
      "weight_g": 450,
      "packed": true
    },
    {
      "name": "Water filter",
      "category": "water",
      "weight_g": 180,
      "packed": true
    },
    {
      "name": "Stove + pot",
      "category": "food",
      "weight_g": 620,
      "packed": true
    },
    {
      "name": "First aid kit",
      "category": "safety",
      "weight_g": 300,
      "packed": true
    },
    {
      "name": "Paper map + compass",
      "category": "navigation",
      "weight_g": 120,
      "packed": false
    },
    {
      "name": "Trash bag",
      "category": "lnt_bag",
      "weight_g": 30,
      "packed": true
    },
    {
      "name": "Biodegradable soap",
      "category": "lnt_soap",
      "weight_g": 90,
      "packed": false
    }
  ]
};

const round1 = (v: number): number => Math.round(v * 10) / 10;
const clamp = (v: number): number => Math.max(0, Math.min(100, v));
const yn = (b: boolean): string => (b ? "yes" : "no");

export function siteScore(s: Site): number {
  return round1(clamp(
    Math.max(0, 20 - (s.fee / 80) * 20) + (s.water ? 25 : 0) + (s.shade ? 15 : 0) +
    Math.max(0, 20 - (s.trail_km / 8) * 20) + (s.fire ? 10 : 0) + (s.permit ? 4 : 10)));
}
export function siteFlags(s: Site): string[] {
  const f: string[] = [];
  if (!s.water) f.push("no_water");
  if (!s.shade) f.push("no_shade");
  if (!s.fire) f.push("fire_ban");
  if (s.permit) f.push("permit_needed");
  return f;
}
export function gearReport(gear: Gear[]) {
  const packedCats = new Set(gear.filter((g) => g.packed).map((g) => g.category));
  const ready = ESSENTIAL.filter((c) => packedCats.has(c));
  const missing = ESSENTIAL.filter((c) => !packedCats.has(c));
  const weight = gear.filter((g) => g.packed).reduce((sum, g) => sum + g.weight_g, 0);
  const lntReady = LNT.filter((c) => packedCats.has(c)).length;
  const lntScore = round1((ready.length / ESSENTIAL.length) * 70 + (lntReady / LNT.length) * 30);
  return { ready, missing, weight_g: weight, lnt_score: lntScore,
           checklist: [...ESSENTIAL, ...LNT].map((c) => [c, packedCats.has(c)] as [string, boolean]) };
}
export function analyze(input: TripInput) {
  if (!input.sites || input.sites.length === 0) throw new Error("no sites");
  const gear = gearReport(input.gear || []);
  const cards = input.sites.map((s) => ({
    name: s.name, score: siteScore(s), price: s.fee,
    headline: "fee " + s.fee + " · trail " + s.trail_km + " km" + (s.water ? " · water" : " · no water"),
    metrics: [["fee", String(s.fee)], ["water", yn(s.water)], ["shade", yn(s.shade)],
              ["trail", s.trail_km + " km"], ["fire", yn(s.fire)], ["permit", yn(s.permit)]] as [string, string][],
    flags: siteFlags(s),
  })).sort((x, y) => y.score - x.score);
  const cheapest = [...input.sites].sort((x, y) => x.fee - y.fee)[0];
  return {
    agente: "ara1821", cards, checklist: gear.checklist,
    extra: [["pack_weight", (gear.weight_g / 1000).toFixed(2) + " kg"],
            ["gear_ready", gear.ready.length + "/" + ESSENTIAL.length],
            ["lnt", String(gear.lnt_score)], ["cheapest", cheapest.name]] as [string, string][],
    summary: { count: cards.length, best: cards[0].name,
               avg_score: round1(cards.reduce((s, c) => s + c.score, 0) / cards.length) },
  };
}
export function demo() { return analyze(structuredClone(DEMO)); }
export function graficoSvg(result = demo()): string {
  const bars = result.cards.map((c, i) => {
    const y = 70 + i * 56; const w = (c.score * 5.2).toFixed(1);
    return '<text x="24" y="' + y + '" fill="#e6f5ea" font-size="17">' + c.name + "</text>" +
      '<rect x="24" y="' + (y + 8) + '" width="' + w + '" height="22" rx="11" fill="#4ade80"/>' +
      '<text x="' + (36 + Number(w)).toFixed(1) + '" y="' + (y + 25) + '" fill="#ffffff" font-size="16" font-weight="bold">' + c.score + "</text>";
  }).join("");
  const h = 90 + result.cards.length * 56;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ' + h + '" width="640" height="' + h + '">' +
    '<rect width="640" height="' + h + '" rx="24" fill="#0a0f14"/>' +
    '<text x="24" y="42" fill="#ffffff" font-size="24" font-weight="bold">ARA 1821 · campsite score</text>' + bars + "</svg>\n";
}
