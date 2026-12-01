# TrackFlow — AI Engineering Company Project

[![4Geeks Academy](https://img.shields.io/badge/4Geeks-Academy-blue)](https://4geeksacademy.com)
[![AI Engineering](https://img.shields.io/badge/track-AI%20Engineering-green)](https://4geeksacademy.com/es/programas-de-carrera/ingenieria-ia)
[![Python](https://img.shields.io/badge/Python-3.12-yellow)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.141-009688)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-16.4-black)](https://nextjs.org)
[![LangGraph](https://img.shields.io/badge/LangGraph-1.2.24-purple)](https://langchain-ai.github.io/langgraph/)
[![Tests](https://img.shields.io/badge/tests-1328%20passed-brightgreen)](#-tests)

> _Instrucciones en español en [README.es.md](./README.es.md)._

**TrackFlow** is a last-mile logistics and warehouse management company founded in 2009 in Los Angeles, operating in the **United States and Spain** (warehouses in Los Angeles and Zaragoza, ~130 employees, 8 carriers). It stores e-commerce brands' inventory, picks and packs their orders, ships them through its carrier network and handles returns.

This monorepo contains the systems, integrations and AI agents built by the internal **TrackFlow Tech** unit to replace manual work: a unified inventory API, telemetry, data pipelines, a sales forecast model, a RAG knowledge base, a LangGraph customer-support agent with memory and guardrails, an MCP server, an agentic RFP workflow, real-time notifications and a full security audit (OWASP + NIST).

📄 The full company briefing is in [`CONTEXT.md`](./CONTEXT.md).

---

## 📦 Deliverables

| # | Deliverable | Stack | PR | Status |
|---|---|---|---|---|
| 1 | **Business logic modules** — shared TypeScript types and utilities for operations, reused by the frontends | TypeScript (`src/`) | #1 | ✅ Complete |
| 2 | **Corporate website** — modular landing page, B2B lead form with strict validation and Schema.org `Organization` markup | Next.js 16, React 19, Tailwind CSS 4 | — | ✅ Complete |
| 3 | **Backoffice** — internal operations panel: inventory, orders, weekly report, knowledge assistant, RFPs and support chat | Next.js 16, React 19, TypeScript | #13 | ✅ Complete |
| 4 | **Talent Pipeline Tracker** — candidate management app | Next.js 16, React 19, TypeScript | — | ✅ Complete |
| 5 | **Authentication & user management** — JWT login, registration, password recovery by email, roles (`user`, `manager`, `admin`), profiles and supplier directory | FastAPI, python-jose, bcrypt (libpass), Resend, TinyDB | — | ✅ Complete |
| 6 | **Incidents Manager** — incidents API with lifecycle transitions, CSV validation contract and summary, plus its frontend (`uis/application`) | FastAPI, TinyDB, Next.js | — | ✅ Complete |
| 7 | **Unified inventory API** — products, inbound/outbound orders and stock calculated per warehouse | FastAPI, SQLModel, Supabase PostgreSQL | #9 | ✅ Complete |
| 8 | **Containerization** — Docker Compose stack for API, frontends and infrastructure services | Docker, Docker Compose | #10, #14 | ✅ Complete |
| 9 | **Backend serialization audit** — Pydantic response contracts for every route | FastAPI, Pydantic v2, pytest | #12 | ✅ Complete |
| 10 | **Frontend performance audit** — Lighthouse baseline vs. after, Core Web Vitals fixes | Lighthouse, Next.js | #12 | ✅ Complete |
| 11 | **Caching optimisation** — TTL cache on the backend, lazy loading and memoization on the frontend | FastAPI, React | #15 | ✅ Complete |
| 12 | **Dev container** — reproducible Codespace with Python, Node and `uv` | Dev Containers | #16 | ✅ Complete |
| 13 | **Telemetry** — event design (20 events, JSON Schema), frontend capture with Web Vitals, storage and a technical report with 4 Pandas metrics | Next.js, FastAPI, Supabase, Pandas | #17–#20 | ✅ Complete |
| 14 | **Business performance data pipeline** — weekly warehouse & client KPI report, 5 subflows, retries, caching and dashboard | Prefect 3.9, Pandas, Supabase | #21–#23 | ✅ Complete |
| 15 | **Nightly telemetry export** — background job scheduled with cron, with run history in `job_runs` | Python, cron, Supabase | #24 | ✅ Complete |
| 16 | **Async task queue** — heavy pipeline runs moved to a worker, exponential backoff and dead-letter queue | Celery 5.7, Redis 7, Flower | #25 | ✅ Complete |
| 17 | **Sales forecast model** — monthly revenue regression with temporal split and model evaluation (cross-validation, learning curve, bias/variance) | scikit-learn (Random Forest), Pandas, Matplotlib | #26, #27 | ✅ Complete |
| 18 | **RAG knowledge base** — commercial assistant over 4 policy documents (SLA, returns, carrier coverage, storage pricing) | Qdrant 1.20, OpenAI-compatible API, FastAPI | #28 | ✅ Complete |
| 19 | **LangGraph support agent** — explicit-state graph with checkpointing and tracing, plus live read-only tools (tickets, inventory) | LangGraph 1.2.24, httpx | #29, #30 | ✅ Complete |
| 20 | **MCP server with OAuth** — incidents and inventory exposed as MCP tools, protected with OAuth (MCP Auth + Logto); the agent consumes it as an MCP client | MCP 1.30 (FastMCP), MCP Auth, langchain-mcp-adapters | #31 | ✅ Complete |
| 21 | **Agent memory & guardrails** — curated episodic memory with human approval, plus a secure system prompt and input/output guardrails | Redis, LangGraph | #32, #33 | ✅ Complete |
| 22 | **Agentic RFP workflow** — PDF intake and routing, per-department drafting with evaluators, and human approval with conflict arbitration | LangGraph, MarkItDown, SQLite checkpointer, Supabase | #34–#36 | ✅ Complete |
| 23 | **Real-time systems** — SSE notifications for new RFPs and token-streaming support chat over WebSocket with abort and rehydration | FastAPI (SSE, WebSocket), Next.js | #37, #38 / #41 | ✅ Complete |
| 24 | **OWASP Top 10 audit** — baseline, fixes across backend, frontend, agentic system and infrastructure; server hardening lab | FastAPI, Docker, ufw, SSH | #39 | ✅ Complete |
| 25 | **Secure AI integration (NIST)** — NIST CSF 2.0 report, AI inventory, LLM rate limits, input sanitization, tool-call guard and prompt-injection tests | FastAPI, LangGraph | #40 | ✅ Complete |

> PR #38 (WebSocket chat) was merged into its parent branch by mistake; its 23 commits reached `main` unchanged through PR #41.

---

## 🏗️ Architecture Overview

```text
uis/                         # User interfaces (Next.js 16 + React 19)
├── website/                 #   Public corporate website            → :3000
├── backoffice/              #   Internal panel: inventory, reporting,
│                            #   knowledge, RFPs, support chat        → :3001
├── application/             #   Auth, suppliers, profile, incidents  → :3002
└── talent-pipeline-tracker/ #   Candidate tracker

services/                    # Backend
├── api/                     #   Main FastAPI app (auth, users, suppliers,
│                            #   inventory, incidents, telemetry)     → :8000
├── agent/                   #   LangGraph CX agent: graph, tools, memory,
│                            #   harness/guardrails, WebSocket chat
├── knowledge/               #   RAG endpoints (/knowledge)
├── reporting/               #   Weekly report + pipeline runs (/reporting)
├── rfp/                     #   Agentic RFP workflow endpoints (/rfp)
├── realtime/                #   SSE event broker (/realtime/events)
├── telemetry/               #   Pandas analysis for the technical report
├── celery_app.py, tasks.py  #   Celery worker and tasks
├── dead_letter.py           #   Dead-letter queue
└── sql/                     #   Supabase DDL (job runs, DLQ, RFP, chat)

mcps/trackflow_mcp/          # MCP server (Streamable HTTP + OAuth)       → :8001

data/
├── raw/                     #   Source data (sales CSV, RFP PDFs)
├── process/                 #   RAG indexing, weekly KPI transforms
├── pipelines/               #   Prefect pipeline, RAG, RFP graphs (rfp_intake/)
└── eval/                    #   Model evaluation outputs

docs/                        # Design docs, verification guides and evidence
infra/                       # cron (nightly export), hardening lab
scripts/                     # CLIs: forecast, evals, probes, nightly export, seeds
packages/shared/             # Shared contracts (incident validation, TS types)
src/                         # Shared TypeScript business logic
tests/                       # pytest suite (API, agent, pipelines, MCP, security)
memory-bank/                 # Progress log and one plan per project (history/)
```

**Backend architecture.** A single FastAPI app (`services/api/main.py`) mounts every router: auth, users, profiles and suppliers use **TinyDB**; inventory, telemetry, reporting, job runs, the dead-letter queue, RFPs and chat sessions use **Supabase PostgreSQL** (SQLModel / SQL scripts in `services/sql/`). **Redis** is the Celery broker and stores the agent's memory; **Qdrant** stores the knowledge-base vectors. LLM and embedding calls go through an OpenAI-compatible API configured by environment variables. The MCP server is an independent process that calls the API with a service key.

**Docker.** [`docker-compose.yml`](./docker-compose.yml) defines `ui`, `api`, `qdrant`, `redis`, `worker` and `flower` (dev profile) on the `trackflow-network` network. Ports are bound to `127.0.0.1` by default (`TRACKFLOW_BIND_ADDR`), and containers run as non-root users.

---

## 🔧 Quick Start

**Requirements:** Python ≥ 3.12, [`uv`](https://docs.astral.sh/uv/), Node.js with npm, Docker. The dev container (`.devcontainer/`) installs all of them and runs `uv sync`.

```bash
uv sync                          # Python dependencies from uv.lock (creates .venv)
source .venv/bin/activate
cp .env.example .env             # then fill in your own values (never commit .env)
docker compose up -d redis qdrant
```

### Backend

```bash
python -m uvicorn services.api.main:app --port 8000 --reload   # API — Swagger at /docs
celery -A services.celery_app worker -l info                    # Celery worker (own terminal)
python -m mcps.trackflow_mcp                                     # MCP server on :8001
docker compose --profile dev up -d flower                        # Flower on :5555 (optional)
```

### Frontends

```bash
cd uis/website && npm install && npm run dev -- --port 3000
cd uis/backoffice && npm install && npm run dev -- --port 3001
cd uis/application && npm install && npm run dev -- --port 3002
cd uis/talent-pipeline-tracker && npm install && npm run dev -- --port 3003
```

### Data, models and agents

```bash
python -m data.process.rag                       # index the knowledge base in Qdrant
python scripts/rag_eval.py --answers             # Recall@3, threshold and faithfulness
python -m data.pipelines.pipeline --trigger manual   # weekly business pipeline (Prefect)
python scripts/nightly_export.py                 # nightly telemetry export (see infra/cron/)
python scripts/sales_forecast.py                 # train and evaluate the sales forecast
python scripts/sales_model_eval.py               # cross-validation and learning curve
python scripts/rfp_approval_run.py --e2e all     # end-to-end RFP workflow scenarios
```

### Full Docker stack

```bash
docker compose up --build        # ui (3000-3002), api (8000), qdrant, redis
docker compose up -d worker      # Celery worker as a container
```

**Supabase:** apply the DDL scripts once in the SQL editor — `services/api/sql/`, `data/pipelines/sql/` and `services/sql/` (in numeric order).

---

## 🧪 Tests

```bash
python -m pytest -q                       # full suite: 1328 passed, 1 skipped
python -m pytest tests/pipelines -q       # agent, RAG, RFP, forecast, guardrails, NIST
python -m pytest tests/mcps -q            # MCP server
python -m pytest tests/test_owasp_access_control.py tests/test_owasp_hardening.py -q
cd uis/backoffice && npm run typecheck    # TypeScript check
```

- The skipped test needs a running Redis (`docker compose up -d redis`).
- **CI:** [`.github/workflows/sales-model-tests.yml`](./.github/workflows/sales-model-tests.yml) runs the model, RAG, agent, guardrail, RFP and MCP tests with `uv sync --frozen` on every pull request and on every push to `main`.
- Most agent tests are deterministic: they use recorded traces and rule-based fallbacks, so they need neither the LLM nor the network.

---

## 🧠 LangGraph Support Agent — Key Details

First-line CX agent for Valentina Cruz's customer-experience team ([`services/agent/`](./services/agent/)).

- **Graph:** explicit `AgentState`, conditional routing between the knowledge base (RAG), live tools (tickets, inventory) or both; honest `no_context` answer when no chunk passes `min_score`.
- **Checkpointing & tracing:** one JSON trace per run (nodes, order, outputs, duration) and `GET /agent/traces/{run_id}` for staff.
- **Tools through MCP:** the agent calls the TrackFlow MCP server as a client instead of hitting the API directly.
- **Memory (Ticket #MEM-092):** curated episodic memory in Redis, separate from the RAG; the agent proposes, the user approves, rejects or edits; deterministic policy, expiry and an append-only audit stream.
- **Guardrails (Ticket #SEC-114):** secure system prompt, deterministic input guard (injection, jailbreak, out-of-scope, sensitive data), isolation of untrusted RAG/tool content, output guard and `blocked`/`redirected` statuses.
- **Endpoints:** `POST /agent/query`, `GET /agent/memory`, `GET /agent/guardrails/summary`, `WS /agent/chat/sessions/{id}/ws`.
- **Docs:** [agent design](./docs/agent/agent-design.md) · [tools](./docs/agent/agent-tools-design.md) · [memory](./docs/agent-memory/memory-design.md) · [guardrails](./docs/agent-guardrails/guardrails-design.md).

## 🔌 MCP Server — Key Details

- **Transport:** Streamable HTTP on `:8001/mcp` ([`mcps/trackflow_mcp/`](./mcps/trackflow_mcp/)).
- **OAuth:** MCP Auth (Protected Resource Metadata + JWT bearer with explicit audience); Logto as the identity provider with M2M apps and `client_credentials`.
- **7 tools:** `incidents_list`, `incidents_get` (`incidents:read`), `incidents_create`, `incidents_update_status` (`incidents:write`), `inventory_list_products`, `inventory_get_product` (`inventory:read`) and `inventory_update_stock`, which is always rejected with `READ_ONLY_RESOURCE`.
- **Least privilege:** separate admin and agent clients, every call audited.
- **Docs:** [`mcps/trackflow_mcp/README.md`](./mcps/trackflow_mcp/README.md).

## 📚 RAG Knowledge Base — Key Details

- **Corpus:** 4 Spanish policy documents in [`docs/company-knowledge-base/`](./docs/company-knowledge-base/) split into 14 semantic chunks.
- **Vector store:** Qdrant collection `trackflow_knowledge` (cosine distance).
- **Recall@3:** 100 % (16/16, the correct chunk ranks first in all of them).
- **Frontend:** knowledge assistant page in the backoffice (`/knowledge`).
- **Docs:** [`docs/rag/rag-design.md`](./docs/rag/rag-design.md).

## 📄 Agentic RFP Workflow — Key Details

- **Part 1 · Intake:** `POST /rfp/tickets` receives a PDF (202), MarkItDown converts it, a dedicated `rfp_intake` graph classifies it, extracts metadata and fans out one worker per department with `Send`.
- **Part 2 · Drafting:** one generator agent per department (warehouse, last mile, reverse logistics) plus deterministic evaluators (readability, relevance, BRIEFING compliance), up to 3 iterations.
- **Part 3 · Approval:** SQLite-checkpointed graphs that stop with `interrupt()` until each department head approves, rejects or asks for changes; conflict detection and arbitration; final document and full trace.
- **Docs:** [intake](./docs/rfp-intake/rfp-intake-design.md) · [drafting](./docs/rfp-drafting/rfp-drafting-design.md) · [approval](./docs/rfp-approval/rfp-approval-design.md).

## ⚡ Real-time — Key Details

- **SSE:** `GET /realtime/events` pushes `rfp_ticket_created` to the backoffice, with keep-alive, `Last-Event-ID` replay and `resync` fallback.
- **WebSocket chat:** the same CX agent streams tokens to the backoffice, can be stopped mid-answer, and conversations rehydrate from PostgreSQL after a reconnect.
- **Docs:** [SSE design](./docs/realtime-sse/sse-design.md) · [WebSocket chat design](./docs/agent-chat-ws/chat-ws-design.md).

## 📊 Data, Pipelines and Models — Key Details

- **Telemetry:** 20 events with JSON Schema, Web Vitals capture, validated storage in Supabase and `GET /telemetry/report` with 4 technical metrics ([plan](./docs/telemetry/telemetry-plan.md), [report](./docs/telemetry/technical-report.md)).
- **Business pipeline:** weekly report per warehouse and client with Prefect 3 subflows ([design](./data/pipelines/PIPELINE_DESIGN.md)).
- **Background jobs:** nightly export with cron and a Celery queue with backoff and dead-letter queue ([async tasks](./docs/async-tasks/README.md)).
- **Sales forecast:** Random Forest on 2024–2025 test data — RMSE 4.0 % of mean revenue, MAPE 3.43 %, R² 0.907 ([model](./docs/sales-forecast/README.md)).

## 🔒 Security — Key Details

- **OWASP Top 10 (2021):** baseline probe 1/8 → 8/8 after fixes; access control on every route, login rate limiting, security headers, non-root containers, ports bound to loopback, and a server-hardening lab (SSH keys only, ufw, permissions) ([audit](./docs/owasp/OWASP_TOP10_AUDIT.md)).
- **NIST CSF 2.0:** AI inventory with owners, LLM call budgets, input sanitization, a single tool-call guard before every MCP call, human confirmation for high-value dispatches, secrets scanner and reproducible prompt-injection tests ([report](./docs/nist/NIST_SECURITY_REPORT.md)).
- **Secrets:** all credentials live in `.env` (ignored by git); start from [`.env.example`](./.env.example). No real values are documented in this repository.

---

## 📁 Key Documentation

| File | Content |
|---|---|
| [`CONTEXT.md`](./CONTEXT.md) | Company briefing (TrackFlow, departments, problems) |
| [`docs/ARCHITECTURE_PROPOSAL.md`](./docs/ARCHITECTURE_PROPOSAL.md) | Overall architecture proposal |
| [`memory-bank/progress.md`](./memory-bank/progress.md) | Development log, newest first |
| [`memory-bank/history/`](./memory-bank/history/) | One phase plan per project |
| [`AUDIT.md`](./AUDIT.md) · [`REPORT.md`](./REPORT.md) | Frontend performance audit and report |
| [`CACHING_REPORT.md`](./CACHING_REPORT.md) | Caching optimisation report |
| [`docs/serialization-audit.md`](./docs/serialization-audit.md) | Backend serialization audit |
| [`docs/telemetry/`](./docs/telemetry/) | Telemetry plan, schemas, verification and technical report |
| [`data/pipelines/PIPELINE_DESIGN.md`](./data/pipelines/PIPELINE_DESIGN.md) | Business performance pipeline design |
| [`docs/async-tasks/README.md`](./docs/async-tasks/README.md) | Celery + Redis task queue |
| [`docs/sales-forecast/README.md`](./docs/sales-forecast/README.md) | Sales forecast model and evaluation |
| [`docs/rag/rag-design.md`](./docs/rag/rag-design.md) | RAG knowledge base design |
| [`docs/agent/`](./docs/agent/) | LangGraph agent (graph and tools) |
| [`mcps/trackflow_mcp/README.md`](./mcps/trackflow_mcp/README.md) | MCP server with OAuth |
| [`docs/agent-memory/memory-design.md`](./docs/agent-memory/memory-design.md) | Agent memory |
| [`docs/agent-guardrails/guardrails-design.md`](./docs/agent-guardrails/guardrails-design.md) | Harness and guardrails |
| [`docs/rfp-intake/`](./docs/rfp-intake/) · [`docs/rfp-drafting/`](./docs/rfp-drafting/) · [`docs/rfp-approval/`](./docs/rfp-approval/) | Agentic RFP workflow |
| [`docs/realtime-sse/`](./docs/realtime-sse/) · [`docs/agent-chat-ws/`](./docs/agent-chat-ws/) | Real-time systems |
| [`docs/owasp/OWASP_TOP10_AUDIT.md`](./docs/owasp/OWASP_TOP10_AUDIT.md) | OWASP Top 10 audit |
| [`docs/nist/NIST_SECURITY_REPORT.md`](./docs/nist/NIST_SECURITY_REPORT.md) | NIST secure AI integration report |
| [`infra/hardening/README.md`](./infra/hardening/README.md) | Server hardening lab |

---

**Developer: Marisin ([@mbcastelblanco](https://github.com/mbcastelblanco))** · 4Geeks Academy — AI Engineering track
