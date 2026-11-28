// EJERCICIO 2 — Triaje de mensajes de clientes (25 min)
// Objetivo: TRES preguntas en UNA sola llamada + lógica en código que decide a quién enviar el mensaje.
//
//   choice -> categoría   (answers.categoria.choice, .probabilities, .confidence)
//   score  -> urgencia    (answers.urgencia.score, número entre niveles)
//   score  -> molestia    (answers.molestia.score)
import { Injectable, NotImplementedException } from '@nestjs/common';
// import { choice, score } from '@typesafe-ai/sdk';
import { JevService } from '../jev/jev.service';
import { ResultadoTriaje } from './interfaces/resultado-triaje.interface';

@Injectable()
export class TriajeService {
  constructor(private readonly jev: JevService) {}

  async triarMensaje(mensaje: string): Promise<ResultadoTriaje> {
    // TODO 1: una sola llamada systemOne con 3 preguntas:
    //   categoria: choice('¿De qué trata el mensaje?', { facturacion: '...', soporte_tecnico: '...', ventas: '...', otro: '...' })
    //   urgencia:  score('¿Qué tan urgente es?', ['Puede esperar', 'Esta semana', 'Hoy mismo'])
    //   molestia:  score('¿Qué tan molesto está el cliente?', ['Tranquilo', 'Preocupado', 'Muy enojado'])
    //
    // TODO 2: decide en CÓDIGO (if/else) el destino y la prioridad. Ideas:
    //   - molestia > 1.5 y urgencia > 1.5  -> 'Gerencia (escalado)'
    //   - confianza < 0.6                  -> 'Atención general'
    //   - si no, según la categoría
    void this.jev; void mensaje;
    throw new NotImplementedException('Ejercicio 2 pendiente: completa TriajeService.triarMensaje()');
  }
}
