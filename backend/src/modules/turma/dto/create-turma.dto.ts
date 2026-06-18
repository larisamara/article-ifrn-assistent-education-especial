import { IsArray, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateTurmaDto {
  @IsString({ message: 'Nome deve ser uma string' })
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @IsString({ message: 'Série deve ser uma string' })
  @IsNotEmpty({ message: 'Série é obrigatória' })
  serie: string;

  @IsString({ message: 'Turno deve ser uma string' })
  @IsNotEmpty({ message: 'Turno é obrigatório' })
  turno: string;

  @IsString({ message: 'Escola deve ser uma string' })
  @IsNotEmpty({ message: 'Escola é obrigatória' })
  escola: string;

  @IsString({ message: 'Ano letivo deve ser uma string' })
  @IsNotEmpty({ message: 'Ano letivo é obrigatório' })
  anoLetivo: string;

  @IsUUID('4', { message: 'ID do professor inválido' })
  @IsNotEmpty({ message: 'ID do professor é obrigatório' })
  professorId: string;

  @IsArray({ message: 'IDs dos alunos deve ser um array' })
  @IsUUID('4', { each: true, message: 'ID de aluno inválido' })
  @IsOptional()
  alunoIds?: string[];
}
