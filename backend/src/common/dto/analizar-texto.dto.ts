import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

/** Cuerpo común de los tres endpoints: un texto a analizar. */
export class AnalizarTextoDto {
  @IsString()
  @IsNotEmpty({ message: 'El texto no puede estar vacío' })
  @MaxLength(2000, { message: 'El texto no puede superar los 2000 caracteres' })
  texto: string;
}
