import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToMany } from 'typeorm';
import { Responsavel } from '../responsavel/responsavel.entity';
import { Turma } from '../turma/turma.entity';

export enum TipoNEE {
  TEA = 'TEA',
  TDAH = 'TDAH',
  ALTAS_HABILIDADES = 'Altas Habilidades',
  DI = 'DI',
  TRANSTORNO_APRENDIZAGEM = 'Transtorno de Aprendizagem',
  OUTROS = 'Outros',
}

export enum AlunoStatus {
  ATIVO = 'Ativo',
  INATIVO = 'Inativo',
  TRANSFERIDO = 'Transferido',
}

@Entity('alunos')
export class Aluno {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  nome: string;

  @Column({ type: 'date', name: 'data_nascimento' })
  dataNascimento: Date;

  @Column({ type: 'varchar', length: 50, unique: true })
  matricula: string;

  @Column({ type: 'enum', enum: TipoNEE, name: 'tipo_nee' })
  tipoNEE: TipoNEE;

  @Column({ type: 'text', name: 'descricao_nee', nullable: true })
  descricaoNEE?: string;

  @Column({ type: 'varchar', length: 50 })
  serie: string;

  @Column({ type: 'varchar', length: 20 })
  turno: string;

  @Column({ type: 'varchar', length: 150 })
  escola: string;

  @Column({ type: 'text', nullable: true })
  observacoes?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  foto?: string;

  @Column({ type: 'enum', enum: AlunoStatus, default: AlunoStatus.ATIVO })
  status: AlunoStatus;

  @OneToMany(() => Responsavel, (responsavel) => responsavel.aluno, { cascade: true })
  responsaveis: Responsavel[];

  @ManyToMany(() => Turma, (turma) => turma.alunos)
  turmas: Turma[];

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;
}
