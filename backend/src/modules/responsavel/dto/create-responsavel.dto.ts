import { IsBoolean, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ParentescoType } from '../responsavel.entity';

export class CreateResponsavelDto {
  @IsString({ message: 'Nome deve ser uma string' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @IsEnum(ParentescoType, { message: 'Parentesco inválido' })
  @IsNotEmpty({ message: 'Parentesco é obrigatório' })
  parentesco: ParentescoType;

  @IsString({ message: 'Telefone deve ser uma string' })
  @IsNotEmpty({ message: 'Telefone é obrigatório' })
  telefone: string;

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
