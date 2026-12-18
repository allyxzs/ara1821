import { createServer } from "node:http";
import { analyze, demo } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 18210;
export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, body: string, type = "application/json") => {
      res.writeHead(code, { "Content-Type": type }); res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, PAGE, "text/html; charset=utf-8");
    if (req.method === "GET" && req.url === "/api/health")
      return send(200, JSON.stringify({ ok: true, agente: "ara1821", porta: PORT }));
    if (req.method === "GET" && req.url === "/api/demo") return send(200, JSON.stringify(demo()));
    if (req.method === "POST" && req.url === "/api/plan") {
      let data = "";
      req.on("data", (c) => { data += c; });
      req.on("end", () => {
        try { send(200, JSON.stringify(analyze(JSON.parse(data)))); }
        catch (e) { send(400, JSON.stringify({ error: String(e) })); }
      });
      return;
    }
    send(404, JSON.stringify({ error: "not found" }));
  });
}
export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () =>
    console.log("ARA 1821 at http://127.0.0.1:" + PORT));
}
