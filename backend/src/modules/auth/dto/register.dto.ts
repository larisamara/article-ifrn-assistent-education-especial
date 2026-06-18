import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { UserRole } from '../../usuario/usuario.entity';

export class RegisterDto {
  @IsString({ message: 'Nome deve ser uma string' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @IsEmail({}, { message: 'E-mail inválido' })
  @IsNotEmpty({ message: 'E-mail é obrigatório' })
  email: string;

  @IsString({ message: 'Senha deve ser uma string' })
  @MinLength(6, { message: 'Senha deve ter no mínimo 6 caracteres' })
  @IsNotEmpty({ message: 'Senha é obrigatória' })
  senha: string;

  @IsEnum(UserRole, { message: 'Role inválido' })
  @IsNotEmpty({ message: 'Role é obrigatório' })
  role: UserRole;

  @IsString({ message: 'Especialização deve ser uma string' })
  @IsOptional()
  especializacao?: string;

  @IsString({ message: 'Telefone deve ser uma string' })
  @IsOptional()
  telefone?: string;
}
