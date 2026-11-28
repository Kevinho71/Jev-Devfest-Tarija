# Taller Jev · DevFest Tarija

**Más allá del chat: Jev, la IA que no conversa, solo decide.**

Proyecto del taller, listo para clonar y ejecutar. La interfaz, el backend y **los tres ejercicios ya están
resueltos**: solo falta colocar tus claves.

Cada ejercicio tiene un **switch Jev / LLM**: la misma tarea, resuelta por Jev o por un LLM conversacional, y por
cada consulta ves su **latencia, tokens y costo**. Además, una tabla compara tus consultas de la sesión.

| Capa | Stack |
|---|---|
| `backend/` | NestJS · TypeScript · `@typesafe-ai/sdk` · cliente LLM compatible con OpenAI |
| `frontend/` | React · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui |

## Antes de empezar

Necesitas **Git**, **Node.js 22 o superior** y **npm 10 o superior** (npm viene incluido con Node.js).
Comprueba qué tienes:

```bash
git --version
node -v      # debe mostrar v22.x o mayor
npm -v       # debe mostrar 10.x o mayor
```

Si alguno falta o es más antiguo, instálalo:

**Windows** (PowerShell; cierra y vuelve a abrir la terminal al terminar)

```powershell
winget install Git.Git
winget install OpenJS.NodeJS.LTS
```

**macOS** (con [Homebrew](https://brew.sh))

```bash
brew install git node@22
```

**Linux / macOS con nvm** (permite cambiar de versión; instrucciones en <https://github.com/nvm-sh/nvm>)

```bash
nvm install 22
nvm use 22
```

Sin `winget` ni Homebrew, descarga los instaladores desde <https://nodejs.org> (versión LTS) y <https://git-scm.com>.

## Arranque rápido

```bash
git clone https://github.com/Kevinho71/Jev-Devfest-Tarija taller-jev
cd taller-jev
npm install          # UNA sola vez, en la carpeta raíz: instala backend y frontend juntos
```

Después de `npm install` se crean solos `backend/.env` y `frontend/.env` (a partir de los `.env.example`).
Abre `backend/.env` y pega las claves (ver [Claves](#claves)):

```env
TYPESAFE_API_KEY=<la clave de Jev>
LLM_API_KEY=<tu clave de Gemini u otro proveedor>
```

Luego arranca todo con un solo comando:

```bash
npm run dev
```

- Frontend: el puerto de `VITE_PORT` en `frontend/.env` (por defecto 5173) → http://localhost:5173
- API: el puerto de `PORT` en `backend/.env` (por defecto 3000) → http://localhost:3000/api

Basta **una** clave para arrancar; con las dos puedes comparar Jev contra el LLM.

> **No hace falta `npm install` dentro de `backend/` ni de `frontend/`.** El proyecto es un monorepo con
> *npm workspaces*: el `npm install` de la raíz instala las dependencias de ambos. Ejecuta todos los comandos
> (`npm install`, `npm run dev`…) desde la carpeta `taller-jev`.

Ningún puerto ni URL está fijo en el código. Para cambiar el puerto del backend, edita `PORT` en `backend/.env` y
`VITE_API_URL` en `frontend/.env`; para el del frontend, `VITE_PORT` y `CORS_ORIGIN`.

### Comandos disponibles (desde la raíz)

| Comando | Qué hace |
|---|---|
| `npm install` | Instala todo (backend + frontend) y crea los `.env` si no existen |
| `npm run dev` | Levanta backend y frontend a la vez, con recarga automática |
| `npm run dev:backend` / `npm run dev:frontend` | Levanta solo uno de los dos |
| `npm run setup` | Crea los `.env` que falten (por si los borraste) |
| `npm run typecheck` | Comprueba los tipos de TypeScript en ambos |
| `npm run build` | Compila backend y frontend |

### Problemas frecuentes

| Síntoma | Solución |
|---|---|
| `Cannot find module` o falta alguna dependencia | Ejecuta `npm install` en la **raíz** (`taller-jev`), no dentro de `backend/` ni `frontend/`. |
| Sigue fallando tras instalar | Borra las carpetas y reinstala: `Remove-Item -Recurse -Force node_modules, backend\node_modules, frontend\node_modules` (PowerShell) o `rm -rf node_modules backend/node_modules frontend/node_modules` (bash), y luego `npm install`. |
| `Missing script: "dev"` | Estás en una carpeta equivocada: vuelve a `taller-jev` y ejecuta `npm run dev`. |
| `Falta una clave` al arrancar el backend | Pega al menos una clave en `backend/.env` y guarda el archivo. |
| `Falta PORT` / `Faltan VITE_API_URL` | Falta el `.env`: ejecuta `npm run setup`. |
| El puerto ya está en uso | Cambia `PORT` en `backend/.env` (y `VITE_API_URL` en `frontend/.env`) o `VITE_PORT`/`CORS_ORIGIN`. |
| `node -v` muestra una versión menor a 22 | Instala Node.js 22 o superior (ver arriba) y abre una terminal nueva. |

## Claves

| Motor | Variable | Dónde se obtiene |
|---|---|---|
| Jev | `TYPESAFE_API_KEY` | la nota del taller: <https://dpaste.org/tGVKu> (si ya venció, pídela al instructor) |
| LLM (Gemini) | `LLM_API_KEY` | https://aistudio.google.com/projects |

Por defecto el LLM es **Gemini 3.5 Flash-Lite** (`LLM_MODEL=gemini-3.5-flash-lite`) por el endpoint compatible con
OpenAI de Google AI Studio. Si el identificador del modelo cambia, ajústalo en `.env`: no hay que tocar código.

### Usar otro proveedor

Sirve cualquiera que exponga `/chat/completions` al estilo OpenAI (OpenAI, Groq, OpenRouter, Ollama, Azure…).
Cambia tres variables y los dos precios:

```env
LLM_BASE_URL=https://api.openai.com/v1
LLM_MODEL=<el modelo que quieras>
LLM_API_KEY=<tu clave>
LLM_PRICE_INPUT_PER_M=<USD por millón de tokens de entrada>
LLM_PRICE_OUTPUT_PER_M=<USD por millón de tokens de salida>
```

### Cómo se calcula el costo

`costo = (tokens de entrada × precio de entrada + tokens de salida × precio de salida) / 1 000 000`, con los tokens
que informa cada API. Los precios por defecto (Jev: $0.042/M de entrada; Gemini 3.5 Flash-Lite: $0.30/M de entrada y
$2.50/M de salida) son los publicados por el proveedor o reportados por terceros: **verifícalos** y cámbialos en `.env`
si no coinciden con tu plan. La latencia es el tiempo total de la petición al proveedor, medido en el backend.

## Los ejercicios

Cada uno es un servicio NestJS ya resuelto. Para practicar desde cero, copia la plantilla de `plantillas/`
sobre el servicio (tiene instrucciones `TODO`); mientras un ejercicio esté sin resolver, su pestaña muestra
**"Ejercicio pendiente"** (HTTP 501).

| # | Ejercicio | Servicio | Plantilla (con TODO) | Tipos de pregunta |
|---|---|---|---|---|
| 1 | Detector de spam | `backend/src/spam/spam.service.ts` | `plantillas/spam.service.ts` | `noul` + umbral |
| 2 | Triaje de mensajes | `backend/src/triaje/triaje.service.ts` | `plantillas/triaje.service.ts` | `choice` + 2 × `score` en una llamada |
| 3 | Priorizador de incidencias | `backend/src/incidencias/incidencias.service.ts` | `plantillas/incidencias.service.ts` | `choice` + `score` + `noul` |

## Referencia rápida del SDK

Los servicios no llaman al SDK directamente: usan `MotorService.preguntar(motor, state, questions)`, que acepta las
**mismas preguntas** del SDK y las responde con Jev o con el LLM, devolviendo las respuestas con la misma forma.

```ts
import { choice, noul, score } from '@typesafe-ai/sdk';

const { answers, metricas } = await this.ia.preguntar(motor, 'Me cobraron dos veces. ¡Urgente!', {
  categoria: choice('¿De qué trata?', { facturacion: 'Cobros', soporte: 'Fallas', otro: 'Otro' }),
  urgencia: score('¿Qué tan urgente es?', ['Puede esperar', 'Esta semana', 'Hoy mismo']),
  reembolso: noul('¿Pide un reembolso?'),
});

answers.categoria.choice;     // 'facturacion' | 'soporte' | 'otro'
answers.categoria.confidence; // 0..1
answers.urgencia.score;       // número entre los niveles (0..2)
answers.reembolso.noul;       // P(sí), 0..1
metricas.latenciaMs;          // y metricas.costoUsd, tokensEntrada, tokensSalida
```

> Con Jev, `confidence`, `probabilities` y `score` salen de las probabilidades reales del modelo. Con el LLM son
> los números que el modelo escribe en su JSON (`probabilities` es una aproximación): justo la diferencia que el
> taller te invita a observar.

## Estructura

```
backend/src/
  config/        validación de variables de entorno (falla rápido si no hay ninguna clave)
  jev/           JevService: cliente del SDK (se crea al primer uso)
  motor/         MotorService (elige Jev o LLM y mide), LlmService (OpenAI-compatible), GET /api/motores
  common/dto/    AnalizarTextoDto (texto + motor, validado con class-validator)
  spam/ triaje/ incidencias/   módulo + controlador + servicio (+ interfaces) por ejercicio
frontend/src/
  components/ui/ componentes shadcn/ui
  components/    Analizador, MotorSwitch, MetricasConsulta, Comparativa, MetricBar
  lib/           api (cliente HTTP) y motor (estado del switch e historial)
  features/      un panel por ejercicio
plantillas/      versiones con TODO de los tres servicios, para practicar desde cero
```

> Las claves viven solo en `backend/.env` (ignorado por git) y nunca llegan al navegador.
