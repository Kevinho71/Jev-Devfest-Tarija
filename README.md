# Taller Jev · DevFest Tarija

**Más allá del chat: Jev, la IA que no conversa, solo decide.**

Proyecto base del taller. La interfaz y la infraestructura ya están hechas: tú solo programas
**las preguntas a Jev** y **la lógica de decisión** en tres servicios del backend.

| Capa | Stack |
|---|---|
| `backend/` | NestJS · TypeScript · `@typesafe-ai/sdk` |
| `frontend/` | React · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui |

## Arranque rápido

Requisitos: Node.js 22+.

```bash
git clone <url-del-repo> taller-jev
cd taller-jev
npm install
cp backend/.env.example backend/.env     # Windows: copy backend\.env.example backend\.env
# edita backend/.env y pega la clave entregada en el taller (TYPESAFE_API_KEY)
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:3000/api

Mientras un ejercicio no esté resuelto, su pestaña muestra **"Ejercicio pendiente"** (HTTP 501). Es lo esperado.

## Los ejercicios

Cada uno es un servicio NestJS con instrucciones `TODO` dentro. No toques nada más.

| # | Ejercicio | Archivo a completar | Tipos de pregunta |
|---|---|---|---|
| 1 | Detector de spam | `backend/src/spam/spam.service.ts` | `noul` + umbral |
| 2 | Triaje de mensajes | `backend/src/triaje/triaje.service.ts` | `choice` + 2 × `score` en una llamada |
| 3 | Priorizador de incidencias | `backend/src/incidencias/incidencias.service.ts` | `choice` + `score` + `noul` (autónomo) |

Soluciones de referencia en `soluciones/` (cópialas sobre el servicio correspondiente).

## Referencia rápida del SDK

```ts
import { choice, noul, score } from '@typesafe-ai/sdk';

const { answers } = await this.jev.client.systemOne({
  state: 'Me cobraron dos veces. ¡Urgente!',
  questions: {
    categoria: choice('¿De qué trata?', { facturacion: 'Cobros', soporte: 'Fallas', otro: 'Otro' }),
    urgencia: score('¿Qué tan urgente es?', ['Puede esperar', 'Esta semana', 'Hoy mismo']),
    reembolso: noul('¿Pide un reembolso?'),
  },
});

answers.categoria.choice;     // 'facturacion' | 'soporte' | 'otro'
answers.categoria.confidence; // 0..1
answers.urgencia.score;       // número entre los niveles (0..2)
answers.reembolso.noul;       // P(sí), 0..1
```

## Estructura

```
backend/src/
  config/        validación de variables de entorno (falla rápido si falta la clave)
  jev/           JevService: cliente del SDK inyectable
  common/dto/    AnalizarTextoDto (validación con class-validator)
  spam/ triaje/ incidencias/   módulo + controlador + servicio (+ interfaces) por ejercicio
frontend/src/
  components/ui/ componentes shadcn/ui
  components/    Analizador (tarjeta genérica) y MetricBar
  features/      un panel por ejercicio
soluciones/      servicios resueltos (solo instructor / revisión)
```

> La clave `TYPESAFE_API_KEY` vive solo en `backend/.env` (ignorado por git) y nunca llega al navegador.
