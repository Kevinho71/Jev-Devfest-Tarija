// SOLUCIÓN Ejercicio 2 — copiar sobre backend/src/triaje/triaje.service.ts
import { Injectable } from '@nestjs/common';
import { choice, score } from '@typesafe-ai/sdk';
import { JevService } from '../jev/jev.service';
import { Destino, ResultadoTriaje } from './interfaces/resultado-triaje.interface';

@Injectable()
export class TriajeService {
  constructor(private readonly jev: JevService) {}

  async triarMensaje(mensaje: string): Promise<ResultadoTriaje> {
    const { answers } = await this.jev.client.systemOne({
      state: mensaje,
      questions: {
        categoria: choice('¿De qué trata el mensaje del cliente?', {
          facturacion: 'Cobros, facturas, reembolsos o pagos.',
          soporte_tecnico: 'Algo no funciona, errores, fallas del producto.',
          ventas: 'Quiere comprar, precios, planes o demostraciones.',
          otro: 'Cualquier otro tema.',
        }),
        urgencia: score('¿Qué tan urgente es el mensaje?', ['Puede esperar', 'Esta semana', 'Hoy mismo']),
        molestia: score('¿Qué tan molesto está el cliente?', ['Tranquilo', 'Preocupado', 'Muy enojado']),
      },
    });

    const categoria = answers.categoria.choice;
    const confianza = answers.categoria.confidence;
    const urgencia = answers.urgencia.score;
    const molestia = answers.molestia.score;

    return {
      categoria,
      confianza,
      urgencia,
      molestia,
      destino: this.elegirDestino(categoria, confianza, urgencia, molestia),
      prioridad: urgencia > 1.3 || molestia > 1.3 ? 'alta' : urgencia > 0.7 ? 'media' : 'baja',
    };
  }

  /** Lógica de decisión 100 % en código: determinista y testeable. */
  private elegirDestino(categoria: string, confianza: number, urgencia: number, molestia: number): Destino {
    if (molestia > 1.5 && urgencia > 1.5) return 'Gerencia (escalado)';
    if (confianza < 0.6) return 'Atención general';
    switch (categoria) {
      case 'facturacion':
        return 'Equipo de Facturación';
      case 'soporte_tecnico':
        return 'Soporte Técnico';
      case 'ventas':
        return 'Ventas';
      default:
        return 'Atención general';
    }
  }
}
