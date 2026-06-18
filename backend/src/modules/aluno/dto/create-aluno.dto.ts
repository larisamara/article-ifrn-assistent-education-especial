import { IsArray, IsDateString, IsEnum, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { TipoNEE, AlunoStatus } from '../aluno.entity';
import { CreateResponsavelDto } from '../../responsavel/dto/create-responsavel.dto';

export class CreateAlunoDto {
  @IsString({ message: 'Nome deve ser uma string' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @IsDateString({}, { message: 'Data de nascimento inválida' })
  @IsNotEmpty({ message: 'Data de nascimento é obrigatória' })
  dataNascimento: string;

  @IsString({ message: 'Matrícula deve ser uma string' })
  @IsNotEmpty({ message: 'Matrícula é obrigatória' })
  matricula: string;

  @IsEnum(TipoNEE, { message: 'Tipo de NEE inválido' })
  @IsNotEmpty({ message: 'Tipo de NEE é obrigatório' })
  tipoNEE: TipoNEE;

  @IsString({ message: 'Descrição do NEE deve ser uma string' })
  @IsOptional()
  descricaoNEE?: string;

  @IsString({ message: 'Série deve ser uma string' })
  @IsNotEmpty({ message: 'Série é obrigatória' })
  serie: string;

  @IsString({ message: 'Turno deve ser uma string' })
  @IsNotEmpty({ message: 'Turno é obrigatório' })
  turno: string;

  @IsString({ message: 'Escola deve ser uma string' })
  @IsNotEmpty({ message: 'Escola é obrigatória' })
  escola: string;

  @IsString({ message: 'Observações devem ser uma string' })
  @IsOptional()
  observacoes?: string;

  @IsString({ message: 'Foto deve ser uma string' })
  @IsOptional()
  foto?: string;

  @IsEnum(AlunoStatus, { message: 'Status inválido' })
  @IsNotEmpty({ message: 'Status é obrigatório' })
  status: AlunoStatus;

  @IsArray({ message: 'Responsáveis deve ser um array' })
  @ValidateNested({ each: true })
  @Type(() => CreateResponsavelDto)
  @IsOptional()
  responsaveis?: CreateResponsavelDto[];
}
