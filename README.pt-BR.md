<p align="center"><img src="assets/demo.gif" alt="ARA 1821 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1821 logo" width="120"></p>

# ARA 1821 — Camping Trip Planner

**Uma barraca sob as estrelas — camping, peso da mochila e Leave No Trace num plano só.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1821/actions/workflows/ci.yml/badge.svg)

## O que faz

ARA 1821 planeja uma viagem de camping: classifica campings por diária, água, sombra, distância da trilha, fogueira e permissão, confere sua lista de equipamentos em seis categorias essenciais, soma o peso da mochila e pontua o preparo Leave No Trace.

- Dashboard escuro premium com metáfora, acento e interação próprios (clique nos cartões, filtro de preço)
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística
- Gráfico de pontuações (`assets/grafico.svg`) gerado pelo próprio código

## Interface

![ARA 1821](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1821 demo
./bin/ara1821 plan exemplo/camping.json
./bin/ara1821 grafico assets/grafico.svg
./bin/ara1821 serve   # http://127.0.0.1:18210
make check
```

## Demo determinística

```text
ARA 1821 — Camping Trip Planner (demo, 2026-12-18)
- Lago Azul Camp           89.0
- Pinheiral Family Camp    80.8
- Rio Claro Eco            71.5
- Dunas do Vento           45.0
- Serra Alta Wild          29.0
5 options · best: Lago Azul Camp · average score 63.1
```

## Entrada de exemplo

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline. Edite com seus números.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1821","porta":18210}` |
| GET | `/api/demo` | deterministic demo ranking |
| POST | `/api/plan` | analyze your JSON (same shape as `exemplo/camping.json`) |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1:18210`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. Interface trilíngue (EN padrão, PT, ES) com preferência salva em `localStorage`.

## Limites honestos

Regras, diárias e condições mudam — confirme permissões, proibição de fogueira e água com o parque/gestor da área antes de ir. Este planejador **não** substitui orientação oficial do parque, previsão do tempo ou treinamento Leave No Trace.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
