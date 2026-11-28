// EJERCICIO 2 — Triaje de mensajes de clientes
// Objetivo: TRES preguntas en UNA sola llamada + lógica en código que decide a quién enviar el mensaje.
//
//   choice -> categoría   (answers.categoria.choice, .probabilities, .confidence)
//   score  -> urgencia    (answers.urgencia.score, número entre niveles)
//   score  -> molestia    (answers.molestia.score)
//
// `motor` es el switch del frontend ('jev' | 'llm'): this.ia.preguntar() lo resuelve por ti
// y devuelve también las métricas (latencia, tokens, costo).
import { Injectable, NotImplementedException } from '@nestjs/common';
// import { choice, score } from '@typesafe-ai/sdk';
import { MotorService } from '../motor/motor.service';
import { ConMetricas, Motor } from '../motor/motor.types';
import { ResultadoTriaje } from './interfaces/resultado-triaje.interface';

@Injectable()
export class TriajeService {
  constructor(private readonly ia: MotorService) {}

  async triarMensaje(mensaje: string, motor: Motor): Promise<ConMetricas<ResultadoTriaje>> {
    // TODO 1: una sola llamada this.ia.preguntar(motor, mensaje, { ... }) con 3 preguntas:
    //   categoria: choice('¿De qué trata el mensaje?', { facturacion: '...', soporte_tecnico: '...', ventas: '...', otro: '...' })
    //   urgencia:  score('¿Qué tan urgente es?', ['Puede esperar', 'Esta semana', 'Hoy mismo'])
    //   molestia:  score('¿Qué tan molesto está el cliente?', ['Tranquilo', 'Preocupado', 'Muy enojado'])
    //   (devuelve { answers, metricas, respuesta })
    //
    // TODO 2: decide en CÓDIGO (if/else) el destino y la prioridad. Ideas:
    //   - molestia > 1.5 y urgencia > 1.5  -> 'Gerencia (escalado)'
    //   - confianza < 0.6                  -> 'Atención general'
    //   - si no, según la categoría
    //   y devuelve { resultado: { ... }, metricas, respuesta }
    void this.ia; void mensaje; void motor;
    throw new NotImplementedException('Ejercicio 2 pendiente: completa TriajeService.triarMensaje()');
  }
}
