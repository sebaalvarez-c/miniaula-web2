import { IsArray, IsInt } from 'class-validator';

// Valida las respuestas recibidas antes de evaluar el intento.
export class SubmitIntentoDto {
  @IsArray()
  @IsInt({ each: true })
  respuestas: number[];
}
