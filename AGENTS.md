# AGENTS.md — Guía para agentes de IA en el monorepo TrackFlow

Este documento fija las normas que cualquier asistente de programación (Claude Code, Copilot, Cursor, Windsurf, agentes del Codespace…) debe seguir al trabajar en este repositorio. Si una instrucción de una tarea contradice este fichero, el agente lo señala y pregunta antes de actuar.

> Visión general del proyecto, entregables y comandos: [`README.es.md`](./README.es.md) · [`README.md`](./README.md).

---

## 1. Contexto obligatorio antes de empezar

Antes de leer código o proponer cambios, el agente lee:

1. [`CONTEXT.md`](./CONTEXT.md) — briefing de la empresa: TrackFlow, sus departamentos, responsables y problemas.
2. [`memory-bank/projectbrief.md`](./memory-bank/projectbrief.md) y [`memory-bank/techContext.md`](./memory-bank/techContext.md) — objetivos y decisiones de arquitectura.
3. [`memory-bank/progress.md`](./memory-bank/progress.md) — estado actual, lo más reciente arriba.
4. El plan del proyecto en curso en [`memory-bank/history/`](./memory-bank/history/) (un fichero `AAAA-MM-DD_<proyecto>.md` por proyecto) y el documento de diseño de su área en `docs/`.
5. El enunciado y la rúbrica del proyecto 4Geeks que se esté resolviendo: cada criterio de aceptación debe quedar cubierto y verificado.

---

## 2. Stack y mapa del repositorio

| Área | Tecnología | Dónde |
|---|---|---|
| Frontends | Next.js 16, React 19, TypeScript, Tailwind CSS 4 | `uis/website` (:3000), `uis/backoffice` (:3001), `uis/application` (:3002), `uis/talent-pipeline-tracker` |
| API | FastAPI, Pydantic v2, SQLModel | `services/api/main.py` monta todos los routers (:8000) |
| Persistencia | TinyDB (auth, usuarios, proveedores, incidencias) · Supabase PostgreSQL (inventario, telemetría, reporting, jobs, RFPs, chat) | `services/api/`, `services/sql/`, `services/api/sql/`, `data/pipelines/sql/` |
| Cola y memoria | Celery + Redis | `services/celery_app.py`, `services/tasks.py`, `services/agent/memory/` |
| Datos y modelos | Pandas, Prefect 3, scikit-learn | `data/`, `scripts/` |
| RAG | Qdrant + API compatible con OpenAI | `data/process/rag.py`, `services/knowledge/` |
| Agentes | LangGraph (agente de CX y grafos de RFPs) | `services/agent/`, `data/pipelines/rfp_intake/` |
| MCP | MCP 1.30 (FastMCP) + MCP Auth (OAuth, Logto) | `mcps/trackflow_mcp/` (:8001) |
| Tiempo real | SSE y WebSocket en FastAPI | `services/realtime/`, `services/agent/chat/` |
| Infraestructura | Docker Compose, cron, laboratorio de bastionado | `docker-compose.yml`, `infra/` |

Reglas de ubicación:

- Cada cosa en su capa: interfaces en `uis/`, APIs y workers en `services/`, datos y pipelines en `data/`, CLIs en `scripts/`, documentación en `docs/`.
- La lógica de negocio no se duplica: se importa desde su ubicación original (`src/`, `packages/shared/`, `services/`).
- Un router nuevo se registra en `services/api/main.py` y su contrato de respuesta se declara (ver §4).

---

## 3. Entorno y comandos

Preparación (una vez por Codespace o por terminal):

```bash
uv sync                                   # dependencias de Python (uv.lock)
source .venv/bin/activate                 # en cada terminal nueva
docker compose up -d redis qdrant         # servicios que necesitan el agente, Celery y el RAG
```

Arranque, cada proceso en su propia terminal:

| Proceso | Comando | Puerto |
|---|---|---|
| API | `python -m uvicorn services.api.main:app --port 8000 --reload` | 8000 (Swagger en `/docs`) |
| Website | `cd uis/website && npm run dev -- --port 3000` | 3000 |
| Backoffice | `cd uis/backoffice && npm run dev -- --port 3001` | 3001 |
| Application | `cd uis/application && npm run dev -- --port 3002` | 3002 |
| Worker de Celery | `celery -A services.celery_app worker -l info` | — |
| Servidor MCP | `python -m mcps.trackflow_mcp` | 8001 |

- La primera vez en cada app de `uis/` hay que ejecutar `npm install` dentro de su carpeta.
- El backoffice y application necesitan la API arrancada para iniciar sesión y cargar datos.

Tests:

```bash
python -m pytest -q                       # suite completa
```

- **Dependencias nuevas:** con `uv add <paquete>` (actualiza `pyproject.toml` y `uv.lock`). Si la imagen Docker de la API la necesita, se añade también a `services/requirements.txt`. Nunca `pip install` suelto.
- **Frontends:** `npm install` dentro de cada app de `uis/`; nunca en la raíz para una app concreta.
- **SQL:** los cambios de esquema van como fichero DDL numerado en `services/sql/` (`00N_<tema>.sql`). Quien los aplica en Supabase es la desarrolladora, no el agente.

---

## 4. Verificación obligatoria antes de cada commit

Ningún cambio se da por terminado sin pasar, en este orden, lo que corresponda a lo modificado:

1. **Python:** `python -m pytest -q` en verde. Si solo se toca un área, primero sus tests (`tests/pipelines/…`, `tests/mcps`…) y después la suite completa antes de cerrar la fase.
2. **TypeScript:** `npm run typecheck` en `uis/backoffice` y `uis/application`; `npm run lint` en `uis/website` y `uis/talent-pipeline-tracker`; `npm run build` si se tocan configuración, layouts o dependencias.
3. **Contratos de la API:** toda ruta declara `response_model` (o un 204 documentado). `tests/test_serialization_contracts.py` lo comprueba; si se añade una ruta, se actualiza su contrato en el mismo commit.
4. **Agente LangGraph:** si cambian el enrutado, los prompts o los nodos, los evals sobre traces grabados (`tests/pipelines/test_agent_evals.py`) deben seguir pasando. Si el cambio es intencionado, se vuelven a grabar con `python scripts/agent_record_traces.py` y se explica en el commit.
5. **Secretos:** `python scripts/secrets_scan.py` sin hallazgos.
6. **Memoria del proyecto:** registrar el avance en `memory-bank/progress.md` (entrada nueva arriba, con fecha) y, si cambia el plan, en el fichero del proyecto en `memory-bank/history/`.

El agente no afirma que algo funciona sin haberlo ejecutado. Si no puede ejecutarlo (falta un servicio, credenciales o red), lo dice y deja el comando exacto para que lo ejecute la desarrolladora.

---

## 5. Git: ramas, commits y PR

- **Ramas:** las crea la desarrolladora. Formato `feature/<tema>`, `fix/<tema>`, `docs/<tema>`, `chore/<tema>`. Los proyectos que dependen de uno pendiente de aprobación se encadenan: la rama nueva sale de la anterior y su PR apunta a ella.
- **Commits:** uno por cambio lógico, con prefijo convencional y descripción en español, por ejemplo `feat: añade el endpoint de salidas de alto valor` o `docs: documenta el diseño del chat por WebSocket`. Nunca mezclar varias correcciones en un commit.
- **El agente no ejecuta** `git pull`, `git push`, `git rebase` ni `git reset --hard`, y no abre ni mergea PR. La sincronización con GitHub la hace la desarrolladora.
- **Merges a `main`:** de abajo arriba en la cadena, cambiando antes la base de cada PR a `main` y siempre con *Create a merge commit* (nunca *squash* ni *rebase*, porque rompen las PR encadenadas).

---

## 6. Seguridad

- **Nunca** leer, imprimir, copiar ni commitear `.env`, `.env.local` ni ningún secreto (claves de LLM, Supabase, Logto, Resend, JWT). Las variables se documentan solo por su nombre en `.env.example`.
- No escribir credenciales por defecto en el código: el admin inicial sale de `SEED_ADMIN_*`.
- Toda ruta nueva tiene control de acceso explícito (`require_staff`, `require_staff_or_service`…) y se añade a la matriz de `tests/test_owasp_access_control.py`.
- El agente LLM nunca recibe datos ni instrucciones sin pasar por los guardrails (`services/agent/harness/`); toda llamada MCP pasa por `tool_call_guard`. Las escrituras y las acciones sensibles requieren confirmación humana.
- Los puertos de Docker se publican en `127.0.0.1` (`TRACKFLOW_BIND_ADDR`). Los contenedores se ejecutan sin root.
- Referencias: [`docs/owasp/OWASP_TOP10_AUDIT.md`](./docs/owasp/OWASP_TOP10_AUDIT.md) y [`docs/nist/NIST_SECURITY_REPORT.md`](./docs/nist/NIST_SECURITY_REPORT.md).

---

## 7. Áreas protegidas

El agente no modifica, elimina ni reestructura lo siguiente sin confirmación explícita de la desarrolladora:

- `infra/`, `docker-compose.yml`, los `Dockerfile` y `.devcontainer/`.
- `.github/workflows/`.
- `CONTEXT.md`, `trackflow-BRIEFING.es.md` y `docs/company-knowledge-base/` (fuentes del negocio y del RAG).
- Los traces grabados y las evidencias de `docs/**/evidence/` y `tests/pipelines/fixtures/`.
- La estructura base de las APIs de `services/` sin una validación previa de arquitectura.

---

## 8. Frontend

- TypeScript estricto: prohibido `any`. Componentes pequeños y reutilizables en `components/`.
- Estilos con Tailwind CSS. Identidad visual de TrackFlow: azul marino como color principal, fondo blanco, grises para textos y bordes, y azul/cian solo como acento. Interfaces sobrias: sin degradados llamativos, brillos ni efectos recargados.
- La comunicación con la API pasa por el cliente HTTP de cada app; las páginas internas verifican la sesión.
- Reglas detalladas: [`.agents/rules/coding-standards.md`](./.agents/rules/coding-standards.md).

---

## 9. Skills de agente

Toda skill de `.agents/skills/` o `skills/` debe cumplir:

- **Objetivo único:** resuelve una sola tarea recurrente del desarrollo o de la logística.
- **Inputs definidos:** parámetros, ficheros o datos de entrada claramente especificados.
- **Output esperado:** qué entrega exactamente (un informe, un fichero validado, un componente…).
- **Criterios de aceptación verificables:** condiciones de éxito binarias o medibles. Si no se pueden verificar con una prueba, la skill no es válida.

Plantilla: [`skills/_template/`](./skills/_template/).

---

## 10. Forma de trabajar

1. Leer el contexto (§1) y la rúbrica.
2. Proponer un plan por fases y guardarlo en `memory-bank/history/AAAA-MM-DD_<proyecto>.md`.
3. Implementar fase a fase, con commits pequeños, y parar al final de cada fase para que la desarrolladora lo revise.
4. Verificar (§4) y dejar las evidencias en `docs/<área>/`: salida de pytest, capturas y guion de verificación manual.
5. Documentar el diseño en `docs/<área>/` y actualizar el README si cambia algo visible para quien lo evalúa.
