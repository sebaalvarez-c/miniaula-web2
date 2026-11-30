import { IsOptional, IsString } from 'class-validator';

// Limita los datos que el instructor puede enviar al crear un curso.
export class CreateCursoDto {
  @IsString()
  titulo: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsString()
  categoria?: string;

  @IsOptional()
  @IsString()
  nivel?: string;
}
