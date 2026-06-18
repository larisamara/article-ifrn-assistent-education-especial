import { IsBoolean, IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';
import { ParentescoType } from '../responsavel.entity';

export class UpdateResponsavelDto {
  @IsString({ message: 'Nome deve ser uma string' })
  @IsOptional()
  nome?: string;

  @IsEnum(ParentescoType, { message: 'Parentesco inválido' })
  @IsOptional()
  parentesco?: ParentescoType;

  @IsString({ message: 'Telefone deve ser uma string' })
  @IsOptional()
  telefone?: string;

  @IsEmail({}, { message: 'E-mail inválido' })
  @IsOptional()
  email?: string;

  @IsString({ message: 'WhatsApp deve ser uma string' })
  @IsOptional()
  whatsapp?: string;

  @IsBoolean({ message: 'Principal deve ser um booleano' })
  @IsOptional()
  principal?: boolean;
}
