import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { Motor, MOTORES } from '../../motor/motor.types';

/** Cuerpo común de los tres endpoints: un texto a analizar y el motor que lo responde. */
export class AnalizarTextoDto {
  @IsString()
  @IsNotEmpty({ message: 'El texto no puede estar vacío' })
  @MaxLength(2000, { message: 'El texto no puede superar los 2000 caracteres' })
  texto: string;

  /** 'jev' (por defecto) o 'llm'. Es el switch del frontend. */
  @IsOptional()
  @IsIn(MOTORES, { message: "El motor debe ser 'jev' o 'llm'" })
  motor: Motor = 'jev';
}
