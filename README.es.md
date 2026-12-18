<p align="center"><img src="assets/demo.gif" alt="ARA 1821 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1821 logo" width="120"></p>

# ARA 1821 — Camping Trip Planner

**Una tienda bajo las estrellas: campamento, peso del equipo y Leave No Trace en un solo plan.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1821/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1821 planifica un viaje de camping: clasifica campamentos por tarifa, agua, sombra, distancia al sendero, fogata y permiso, revisa tu equipo en seis categorías esenciales, suma el peso de la mochila y puntúa la preparación Leave No Trace.

- Panel oscuro premium con metáfora, acento e interacción propios (clic en tarjetas, filtro de precio)
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo offline determinista
- Gráfico de puntuaciones (`assets/grafico.svg`) generado por el propio código

## Interfaz

![ARA 1821](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1821 demo
./bin/ara1821 plan exemplo/camping.json
./bin/ara1821 grafico assets/grafico.svg
./bin/ara1821 serve   # http://127.0.0.1:18210
make check
```

## Demo determinista

```text
ARA 1821 — Camping Trip Planner (demo, 2026-12-18)
- Lago Azul Camp           89.0
- Pinheiral Family Camp    80.8
- Rio Claro Eco            71.5
- Dunas do Vento           45.0
- Serra Alta Wild          29.0
5 options · best: Lago Azul Camp · average score 63.1
```

## Entrada de ejemplo

Ver [`exemplo/`](exemplo/): datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente offline. Edítalos con tus números.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1821","porta":18210}` |
| GET | `/api/demo` | deterministic demo ranking |
| POST | `/api/plan` | analyze your JSON (same shape as `exemplo/camping.json`) |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1:18210`, offline, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. Interfaz trilingüe (EN por defecto, PT, ES) con preferencia guardada en `localStorage`.

## Límites honestos

Las reglas, tarifas y condiciones cambian: confirma permisos, prohibiciones de fogata y agua con el parque/gestor antes de ir. Este planificador **no** sustituye la guía oficial del parque, el pronóstico ni la formación Leave No Trace.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
