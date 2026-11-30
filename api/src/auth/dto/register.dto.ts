import { IsEmail, IsString, MinLength } from 'class-validator';

// Este DTO valida los campos de registro antes de crear la cuenta.
export class RegisterDto {
  @IsString()
  nombre: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}
