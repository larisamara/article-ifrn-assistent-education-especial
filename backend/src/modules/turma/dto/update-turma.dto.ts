import { IsArray, IsOptional, IsString, IsUUID } from 'class-validator';

export class UpdateTurmaDto {
  @IsString({ message: 'Nome deve ser uma string' })
  @IsOptional()
  nome?: string;

  @IsString({ message: 'Série deve ser uma string' })
  @IsOptional()
  serie?: string;

  @IsString({ message: 'Turno deve ser uma string' })
  @IsOptional()
  turno?: string;

  @IsString({ message: 'Escola deve ser uma string' })
  @IsOptional()
  escola?: string;

  @IsString({ message: 'Ano letivo deve ser uma string' })
  @IsOptional()
  anoLetivo?: string;

  @IsUUID('4', { message: 'ID do professor inválido' })
  @IsOptional()
  professorId?: string;

  @IsArray({ message: 'IDs dos alunos deve ser um array' })
  @IsUUID('4', { each: true, message: 'ID de aluno inválido' })
  @IsOptional()
  alunoIds?: string[];
}
