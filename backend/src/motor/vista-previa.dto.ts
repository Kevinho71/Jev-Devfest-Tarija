import { IsNotEmpty, IsObject, IsString, MaxLength } from 'class-validator';

/** Cuerpo de POST /api/motores/vista-previa: un texto y las preguntas con la forma del SDK (type, instructions, criteria). */
export class VistaPreviaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  state: string;

  @IsObject()
  questions: Record<string, unknown>;
}
