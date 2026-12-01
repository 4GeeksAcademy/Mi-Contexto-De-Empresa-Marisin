# TrackFlow — Proyecto de Empresa de AI Engineering

[![4Geeks Academy](https://img.shields.io/badge/4Geeks-Academy-blue)](https://4geeksacademy.com)
[![AI Engineering](https://img.shields.io/badge/track-AI%20Engineering-green)](https://4geeksacademy.com/es/programas-de-carrera/ingenieria-ia)
[![Python](https://img.shields.io/badge/Python-3.12-yellow)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.141-009688)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-16.4-black)](https://nextjs.org)
[![LangGraph](https://img.shields.io/badge/LangGraph-1.2.24-purple)](https://langchain-ai.github.io/langgraph/)
[![Tests](https://img.shields.io/badge/tests-1328%20passed-brightgreen)](#-tests)

> _Instructions in English in [README.md](./README.md)._

**TrackFlow** es una empresa de logística de última milla y gestión de almacenes fundada en 2009 en Los Ángeles, que opera en **Estados Unidos y España** (almacenes en Los Ángeles y Zaragoza, unos 130 empleados y 8 transportistas). Almacena el inventario de marcas de e-commerce, prepara y empaqueta sus pedidos, los envía a través de su red de transportistas y gestiona las devoluciones.

Este monorepo reúne los sistemas, integraciones y agentes de IA construidos por la unidad interna **TrackFlow Tech** para sustituir trabajo manual: una API de inventario unificada, telemetría, pipelines de datos, un modelo de predicción de ventas, una base de conocimiento RAG, un agente de soporte con LangGraph con memoria y guardrails, un servidor MCP, un flujo agéntico de RFPs, notificaciones en tiempo real y una auditoría de seguridad completa (OWASP + NIST).

📄 El briefing completo de la empresa está en [`CONTEXT.md`](./CONTEXT.md).

---

## 📦 Entregables

| # | Entregable | Stack | PR | Estado |
|---|---|---|---|---|
| 1 | **Módulos de lógica de negocio** — tipos y utilidades TypeScript compartidos de operaciones, reutilizados por los frontends | TypeScript (`src/`) | #1 | ✅ Completo |
| 2 | **Web corporativa** — landing modular, formulario B2B con validaciones estrictas y marcado Schema.org `Organization` | Next.js 16, React 19, Tailwind CSS 4 | — | ✅ Completo |
| 3 | **Backoffice** — panel interno de operaciones: inventario, órdenes, reporte semanal, asistente de conocimiento, RFPs y chat de soporte | Next.js 16, React 19, TypeScript | #13 | ✅ Completo |
| 4 | **Talent Pipeline Tracker** — aplicación de gestión de candidatos | Next.js 16, React 19, TypeScript | — | ✅ Completo |
| 5 | **Autenticación y gestión de usuarios** — login con JWT, registro, recuperación de contraseña por email, roles (`user`, `manager`, `admin`), perfiles y directorio de proveedores | FastAPI, python-jose, bcrypt (libpass), Resend, TinyDB | — | ✅ Completo |
| 6 | **Gestor de incidencias** — API de incidencias con transiciones de estado, contrato de validación CSV y resumen, y su frontend (`uis/application`) | FastAPI, TinyDB, Next.js | — | ✅ Completo |
| 7 | **API de inventario unificada** — productos, órdenes de entrada y salida y stock calculado por almacén | FastAPI, SQLModel, Supabase PostgreSQL | #9 | ✅ Completo |
| 8 | **Contenedorización** — stack de Docker Compose para la API, los frontends y los servicios de infraestructura | Docker, Docker Compose | #10, #14 | ✅ Completo |
| 9 | **Auditoría de serialización del backend** — contratos de respuesta Pydantic en todas las rutas | FastAPI, Pydantic v2, pytest | #12 | ✅ Completo |
| 10 | **Auditoría de rendimiento frontend** — Lighthouse antes y después, correcciones de Core Web Vitals | Lighthouse, Next.js | #12 | ✅ Completo |
| 11 | **Optimización con caching** — caché TTL en el backend, lazy loading y memoización en el frontend | FastAPI, React | #15 | ✅ Completo |
| 12 | **Dev container** — Codespace reproducible con Python, Node y `uv` | Dev Containers | #16 | ✅ Completo |
| 13 | **Telemetría** — diseño de eventos (20 eventos, JSON Schema), captura en el frontend con Web Vitals, almacenamiento y reporte técnico con 4 métricas en Pandas | Next.js, FastAPI, Supabase, Pandas | #17–#20 | ✅ Completo |
| 14 | **Pipeline de Desempeño de Negocio** — reporte semanal de KPIs por almacén y cliente, 5 subflows, reintentos, caché y dashboard | Prefect 3.9, Pandas, Supabase | #21–#23 | ✅ Completo |
| 15 | **Exportación nocturna de telemetría** — proceso en segundo plano programado con cron, con historial de ejecuciones en `job_runs` | Python, cron, Supabase | #24 | ✅ Completo |
| 16 | **Cola de tareas asíncronas** — las corridas pesadas del pipeline pasan a un worker, con backoff exponencial y dead-letter queue | Celery 5.7, Redis 7, Flower | #25 | ✅ Completo |
| 17 | **Modelo de predicción de ventas** — regresión de ingresos mensuales con split temporal y evaluación del modelo (validación cruzada, curva de aprendizaje, sesgo/varianza) | scikit-learn (Random Forest), Pandas, Matplotlib | #26, #27 | ✅ Completo |
| 18 | **Base de conocimiento RAG** — asistente comercial sobre 4 documentos de políticas (SLA, devoluciones, cobertura de transportistas, tarifas de almacenamiento) | Qdrant 1.20, API compatible con OpenAI, FastAPI | #28 | ✅ Completo |
| 19 | **Agente de soporte con LangGraph** — grafo con estado explícito, checkpointing y trazas, y tools en vivo de solo lectura (tickets, inventario) | LangGraph 1.2.24, httpx | #29, #30 | ✅ Completo |
| 20 | **Servidor MCP con OAuth** — incidencias e inventario expuestos como tools MCP, protegidos con OAuth (MCP Auth + Logto); el agente lo consume como cliente MCP | MCP 1.30 (FastMCP), MCP Auth, langchain-mcp-adapters | #31 | ✅ Completo |
| 21 | **Memoria y guardrails del agente** — memoria episódica curada con aprobación humana, system prompt seguro y guardias de entrada y salida | Redis, LangGraph | #32, #33 | ✅ Completo |
| 22 | **Flujo agéntico de RFPs** — recepción y enrutado de PDFs, borradores por departamento con evaluadores y aprobación humana con arbitraje de conflictos | LangGraph, MarkItDown, checkpointer SQLite, Supabase | #34–#36 | ✅ Completo |
| 23 | **Sistemas en tiempo real** — notificaciones SSE de nuevas RFPs y chat de soporte por WebSocket con streaming de tokens, interrupción y rehidratación | FastAPI (SSE, WebSocket), Next.js | #37, #38 / #41 | ✅ Completo |
| 24 | **Auditoría OWASP Top 10** — línea base y correcciones en backend, frontend, sistema agéntico e infraestructura; laboratorio de bastionado del servidor | FastAPI, Docker, ufw, SSH | #39 | ✅ Completo |
| 25 | **Integración segura de IA (NIST)** — informe NIST CSF 2.0, inventario de IA, límites de llamadas al LLM, saneado de la entrada, guardia de llamadas a tools y tests de prompt injection | FastAPI, LangGraph | #40 | ✅ Completo |

> El PR #38 (chat por WebSocket) se mergeó por error en su rama padre; sus 23 commits llegaron a `main` sin cambios con el PR #41.

---

## 🏗️ Arquitectura

```text
uis/                         # Interfaces de usuario (Next.js 16 + React 19)
├── website/                 #   Web corporativa pública               → :3000
├── backoffice/              #   Panel interno: inventario, reporting,
│                            #   conocimiento, RFPs, chat de soporte    → :3001
├── application/             #   Auth, proveedores, perfil, incidencias → :3002
└── talent-pipeline-tracker/ #   Gestión de candidatos

services/                    # Backend
├── api/                     #   API FastAPI principal (auth, usuarios,
│                            #   proveedores, inventario, incidencias,
│                            #   telemetría)                            → :8000
├── agent/                   #   Agente de CX con LangGraph: grafo, tools,
│                            #   memoria, harness/guardrails, chat WebSocket
├── knowledge/               #   Endpoints del RAG (/knowledge)
├── reporting/               #   Reporte semanal y corridas del pipeline (/reporting)
├── rfp/                     #   Endpoints del flujo de RFPs (/rfp)
├── realtime/                #   Broker de eventos SSE (/realtime/events)
├── telemetry/               #   Análisis con Pandas del reporte técnico
├── celery_app.py, tasks.py  #   Worker y tareas de Celery
├── dead_letter.py           #   Dead-letter queue
└── sql/                     #   DDL de Supabase (job runs, DLQ, RFP, chat)

mcps/trackflow_mcp/          # Servidor MCP (Streamable HTTP + OAuth)      → :8001

data/
├── raw/                     #   Datos de origen (CSV de ventas, PDFs de RFP)
├── process/                 #   Indexado del RAG, transformaciones de KPIs
├── pipelines/               #   Pipeline de Prefect, RAG, grafos de RFP (rfp_intake/)
└── eval/                    #   Resultados de la evaluación del modelo

docs/                        # Diseños, guías de verificación y evidencias
infra/                       # cron (exportación nocturna), laboratorio de bastionado
scripts/                     # CLIs: predicción, evals, sondas, exportación, semillas
packages/shared/             # Contratos compartidos (validación de incidencias, tipos TS)
src/                         # Lógica de negocio TypeScript compartida
tests/                       # Suite de pytest (API, agente, pipelines, MCP, seguridad)
memory-bank/                 # Registro de avance y un plan por proyecto (history/)
```

**Arquitectura del backend.** Una única app FastAPI (`services/api/main.py`) monta todos los routers: auth, usuarios, perfiles y proveedores usan **TinyDB**; inventario, telemetría, reporting, ejecuciones de jobs, la dead-letter queue, las RFPs y las sesiones de chat usan **Supabase PostgreSQL** (SQLModel y scripts SQL en `services/sql/`). **Redis** es el broker de Celery y guarda la memoria del agente; **Qdrant** guarda los vectores de la base de conocimiento. Las llamadas al LLM y a los embeddings van por una API compatible con OpenAI configurada con variables de entorno. El servidor MCP es un proceso independiente que llama a la API con una clave de servicio.

**Docker.** [`docker-compose.yml`](./docker-compose.yml) define `ui`, `api`, `qdrant`, `redis`, `worker` y `flower` (perfil `dev`) en la red `trackflow-network`. Los puertos se publican en `127.0.0.1` por defecto (`TRACKFLOW_BIND_ADDR`) y los contenedores se ejecutan con usuarios sin privilegios.

---

## 🔧 Puesta en marcha

**Requisitos:** Python ≥ 3.12, [`uv`](https://docs.astral.sh/uv/), Node.js con npm y Docker. El dev container (`.devcontainer/`) instala todo y ejecuta `uv sync`.

```bash
uv sync                          # dependencias de Python desde uv.lock (crea .venv)
source .venv/bin/activate
cp .env.example .env             # después rellena tus propios valores (nunca subas .env)
docker compose up -d redis qdrant
```

### Backend

```bash
python -m uvicorn services.api.main:app --port 8000 --reload   # API — Swagger en /docs
celery -A services.celery_app worker -l info                    # worker de Celery (en otra terminal)
python -m mcps.trackflow_mcp                                     # servidor MCP en :8001
docker compose --profile dev up -d flower                        # Flower en :5555 (opcional)
```

### Frontends

```bash
cd uis/website && npm install && npm run dev -- --port 3000
cd uis/backoffice && npm install && npm run dev -- --port 3001
cd uis/application && npm install && npm run dev -- --port 3002
cd uis/talent-pipeline-tracker && npm install && npm run dev -- --port 3003
```

### Datos, modelos y agentes

```bash
python -m data.process.rag                       # indexa la base de conocimiento en Qdrant
python scripts/rag_eval.py --answers             # Recall@3, umbral y fidelidad
python -m data.pipelines.pipeline --trigger manual   # pipeline semanal de negocio (Prefect)
python scripts/nightly_export.py                 # exportación nocturna (ver infra/cron/)
python scripts/sales_forecast.py                 # entrena y evalúa la predicción de ventas
python scripts/sales_model_eval.py               # validación cruzada y curva de aprendizaje
python scripts/rfp_approval_run.py --e2e all     # escenarios de extremo a extremo del flujo de RFPs
```

### Stack completo en Docker

```bash
docker compose up --build        # ui (3000-3002), api (8000), qdrant, redis
docker compose up -d worker      # worker de Celery como contenedor
```

**Supabase:** aplica una vez los scripts DDL en el SQL Editor — `services/api/sql/`, `data/pipelines/sql/` y `services/sql/` (en orden numérico).

---

## 🧪 Tests

```bash
python -m pytest -q                       # suite completa: 1328 passed, 1 skipped
python -m pytest tests/pipelines -q       # agente, RAG, RFP, predicción, guardrails, NIST
python -m pytest tests/mcps -q            # servidor MCP
python -m pytest tests/test_owasp_access_control.py tests/test_owasp_hardening.py -q
cd uis/backoffice && npm run typecheck    # comprobación de TypeScript
```

- El test que se salta necesita Redis arrancado (`docker compose up -d redis`).
- **CI:** [`.github/workflows/sales-model-tests.yml`](./.github/workflows/sales-model-tests.yml) ejecuta los tests del modelo, el RAG, el agente, los guardrails, las RFPs y el MCP con `uv sync --frozen` en cada pull request y en cada push a `main`.
- La mayoría de los tests del agente son deterministas: usan trazas grabadas y respaldos por reglas, así que no necesitan ni el LLM ni la red.

---

## 🧠 Agente de soporte con LangGraph — Detalles clave

Agente de primera línea para el equipo de experiencia de cliente de Valentina Cruz ([`services/agent/`](./services/agent/)).

- **Grafo:** `AgentState` explícito y enrutado condicional entre la base de conocimiento (RAG), las tools en vivo (tickets, inventario) o ambas; respuesta honesta `no_context` cuando ningún chunk supera `min_score`.
- **Checkpointing y trazas:** una traza JSON por corrida (nodos, orden, salidas, duración) y `GET /agent/traces/{run_id}` para el personal.
- **Tools a través de MCP:** el agente llama al servidor MCP de TrackFlow como cliente en lugar de llamar directamente a la API.
- **Memoria (Ticket #MEM-092):** memoria episódica curada en Redis, separada del RAG; el agente propone y la persona aprueba, rechaza o edita; política determinista, caducidad y auditoría append-only.
- **Guardrails (Ticket #SEC-114):** system prompt seguro, guardia de entrada determinista (inyección, jailbreak, fuera de dominio, datos sensibles), aislamiento del contenido no confiable del RAG y de las tools, guardia de salida y estados `blocked`/`redirected`.
- **Endpoints:** `POST /agent/query`, `GET /agent/memory`, `GET /agent/guardrails/summary`, `WS /agent/chat/sessions/{id}/ws`.
- **Docs:** [diseño del agente](./docs/agent/agent-design.md) · [tools](./docs/agent/agent-tools-design.md) · [memoria](./docs/agent-memory/memory-design.md) · [guardrails](./docs/agent-guardrails/guardrails-design.md).

## 🔌 Servidor MCP — Detalles clave

- **Transporte:** Streamable HTTP en `:8001/mcp` ([`mcps/trackflow_mcp/`](./mcps/trackflow_mcp/)).
- **OAuth:** MCP Auth (Protected Resource Metadata + JWT bearer con audiencia explícita); Logto como proveedor de identidad con apps M2M y `client_credentials`.
- **7 tools:** `incidents_list`, `incidents_get` (`incidents:read`), `incidents_create`, `incidents_update_status` (`incidents:write`), `inventory_list_products`, `inventory_get_product` (`inventory:read`) e `inventory_update_stock`, que siempre se rechaza con `READ_ONLY_RESOURCE`.
- **Mínimo privilegio:** clientes separados para admin y agente, y cada llamada queda auditada.
- **Docs:** [`mcps/trackflow_mcp/README.md`](./mcps/trackflow_mcp/README.md).

## 📚 Base de conocimiento RAG — Detalles clave

- **Corpus:** 4 documentos de políticas en español en [`docs/company-knowledge-base/`](./docs/company-knowledge-base/), divididos en 14 chunks semánticos.
- **Base vectorial:** colección `trackflow_knowledge` de Qdrant (distancia coseno).
- **Recall@3:** 100 % (16/16; el chunk correcto sale primero en todas).
- **Frontend:** página del asistente de conocimiento en el backoffice (`/knowledge`).
- **Docs:** [`docs/rag/rag-design.md`](./docs/rag/rag-design.md).

## 📄 Flujo agéntico de RFPs — Detalles clave

- **Parte 1 · Recepción:** `POST /rfp/tickets` recibe un PDF (202), MarkItDown lo convierte y un grafo dedicado `rfp_intake` lo clasifica, extrae los metadatos y reparte el trabajo con `Send`, un worker por departamento.
- **Parte 2 · Borradores:** un agente generador por departamento (almacén, última milla, logística inversa) y evaluadores deterministas (legibilidad, pertinencia, cumplimiento del BRIEFING), con un máximo de 3 iteraciones.
- **Parte 3 · Aprobación:** grafos con checkpointer SQLite que se detienen con `interrupt()` hasta que cada responsable de departamento aprueba, rechaza o pide cambios; detección y arbitraje de conflictos; documento final y traza completa.
- **Docs:** [recepción](./docs/rfp-intake/rfp-intake-design.md) · [borradores](./docs/rfp-drafting/rfp-drafting-design.md) · [aprobación](./docs/rfp-approval/rfp-approval-design.md).

## ⚡ Tiempo real — Detalles clave

- **SSE:** `GET /realtime/events` envía `rfp_ticket_created` al backoffice, con keep-alive, replay con `Last-Event-ID` y `resync` de respaldo.
- **Chat por WebSocket:** el mismo agente de CX envía los tokens al backoffice en streaming, se puede detener a mitad de respuesta y la conversación se rehidrata desde PostgreSQL tras una reconexión.
- **Docs:** [diseño SSE](./docs/realtime-sse/sse-design.md) · [diseño del chat WebSocket](./docs/agent-chat-ws/chat-ws-design.md).

## 📊 Datos, pipelines y modelos — Detalles clave

- **Telemetría:** 20 eventos con JSON Schema, captura de Web Vitals, almacenamiento validado en Supabase y `GET /telemetry/report` con 4 métricas técnicas ([plan](./docs/telemetry/telemetry-plan.md), [reporte](./docs/telemetry/technical-report.md)).
- **Pipeline de negocio:** reporte semanal por almacén y cliente con subflows de Prefect 3 ([diseño](./data/pipelines/PIPELINE_DESIGN.md)).
- **Procesos en segundo plano:** exportación nocturna con cron y cola de Celery con backoff y dead-letter queue ([tareas asíncronas](./docs/async-tasks/README.md)).
- **Predicción de ventas:** Random Forest sobre el conjunto de prueba 2024–2025 — RMSE del 4,0 % del ingreso medio, MAPE 3,43 %, R² 0,907 ([modelo](./docs/sales-forecast/README.md)).

## 🔒 Seguridad — Detalles clave

- **OWASP Top 10 (2021):** sonda de la línea base 1/8 → 8/8 tras las correcciones; control de acceso en todas las rutas, límite de intentos de login, cabeceras de seguridad, contenedores sin root, puertos solo en loopback y laboratorio de bastionado del servidor (SSH solo con clave, ufw, permisos) ([auditoría](./docs/owasp/OWASP_TOP10_AUDIT.md)).
- **NIST CSF 2.0:** inventario de IA con responsables, presupuesto de llamadas al LLM, saneado de la entrada, una única guardia antes de cada llamada MCP, confirmación humana para despachos de alto valor, escáner de secretos y tests reproducibles de prompt injection ([informe](./docs/nist/NIST_SECURITY_REPORT.md)).
- **Secretos:** todas las credenciales viven en `.env` (ignorado por git); se parte de [`.env.example`](./.env.example). En este repositorio no se documenta ningún valor real.

---

## 📁 Documentación clave

| Fichero | Contenido |
|---|---|
| [`CONTEXT.md`](./CONTEXT.md) | Briefing de la empresa (TrackFlow, departamentos, problemas) |
| [`docs/ARCHITECTURE_PROPOSAL.md`](./docs/ARCHITECTURE_PROPOSAL.md) | Propuesta de arquitectura general |
| [`memory-bank/progress.md`](./memory-bank/progress.md) | Registro de avance, lo más reciente primero |
| [`memory-bank/history/`](./memory-bank/history/) | Un plan por fases de cada proyecto |
| [`AUDIT.md`](./AUDIT.md) · [`REPORT.md`](./REPORT.md) | Auditoría e informe de rendimiento frontend |
| [`CACHING_REPORT.md`](./CACHING_REPORT.md) | Informe de la optimización con caching |
| [`docs/serialization-audit.md`](./docs/serialization-audit.md) | Auditoría de serialización del backend |
| [`docs/telemetry/`](./docs/telemetry/) | Plan, esquemas, verificación y reporte técnico de telemetría |
| [`data/pipelines/PIPELINE_DESIGN.md`](./data/pipelines/PIPELINE_DESIGN.md) | Diseño del Pipeline de Desempeño de Negocio |
| [`docs/async-tasks/README.md`](./docs/async-tasks/README.md) | Cola de tareas con Celery + Redis |
| [`docs/sales-forecast/README.md`](./docs/sales-forecast/README.md) | Modelo de predicción de ventas y su evaluación |
| [`docs/rag/rag-design.md`](./docs/rag/rag-design.md) | Diseño de la base de conocimiento RAG |
| [`docs/agent/`](./docs/agent/) | Agente LangGraph (grafo y tools) |
| [`mcps/trackflow_mcp/README.md`](./mcps/trackflow_mcp/README.md) | Servidor MCP con OAuth |
| [`docs/agent-memory/memory-design.md`](./docs/agent-memory/memory-design.md) | Memoria del agente |
| [`docs/agent-guardrails/guardrails-design.md`](./docs/agent-guardrails/guardrails-design.md) | Harness y guardrails |
| [`docs/rfp-intake/`](./docs/rfp-intake/) · [`docs/rfp-drafting/`](./docs/rfp-drafting/) · [`docs/rfp-approval/`](./docs/rfp-approval/) | Flujo agéntico de RFPs |
| [`docs/realtime-sse/`](./docs/realtime-sse/) · [`docs/agent-chat-ws/`](./docs/agent-chat-ws/) | Sistemas en tiempo real |
| [`docs/owasp/OWASP_TOP10_AUDIT.md`](./docs/owasp/OWASP_TOP10_AUDIT.md) | Auditoría OWASP Top 10 |
| [`docs/nist/NIST_SECURITY_REPORT.md`](./docs/nist/NIST_SECURITY_REPORT.md) | Informe NIST de integración segura de IA |
| [`infra/hardening/README.md`](./infra/hardening/README.md) | Laboratorio de bastionado del servidor |

---

**Desarrolladora: Marisin ([@mbcastelblanco](https://github.com/mbcastelblanco))** · 4Geeks Academy — track de AI Engineering
