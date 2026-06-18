import { IsArray, IsDateString, IsEnum, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { TipoNEE, AlunoStatus } from '../aluno.entity';
import { CreateResponsavelDto } from '../../responsavel/dto/create-responsavel.dto';

export class UpdateAlunoDto {
  @IsString({ message: 'Nome deve ser uma string' })
  @IsOptional()
  nome?: string;

  @IsDateString({}, { message: 'Data de nascimento inválida' })
  @IsOptional()
  dataNascimento?: string;

  @IsString({ message: 'Matrícula deve ser uma string' })
  @IsOptional()
  matricula?: string;

  @IsEnum(TipoNEE, { message: 'Tipo de NEE inválido' })
  @IsOptional()
  tipoNEE?: TipoNEE;

  @IsString({ message: 'Descrição do NEE deve ser uma string' })
  @IsOptional()
  descricaoNEE?: string;

  @IsString({ message: 'Série deve ser uma string' })
  @IsOptional()
  serie?: string;

  @IsString({ message: 'Turno deve ser uma string' })
  @IsOptional()
  turno?: string;

  @IsString({ message: 'Escola deve ser uma string' })
  @IsOptional()
  escola?: string;

  @IsString({ message: 'Observações devem ser uma string' })
  @IsOptional()
  observacoes?: string;

  @IsString({ message: 'Foto deve ser uma string' })
  @IsOptional()
  foto?: string;

  @IsEnum(AlunoStatus, { message: 'Status inválido' })
  @IsOptional()
  status?: AlunoStatus;

  @IsArray({ message: 'Responsáveis deve ser um array' })
  @ValidateNested({ each: true })
  @Type(() => CreateResponsavelDto)
  @IsOptional()
  responsaveis?: CreateResponsavelDto[];
}
