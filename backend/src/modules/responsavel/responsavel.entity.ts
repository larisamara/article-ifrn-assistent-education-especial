import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Aluno } from '../aluno/aluno.entity';

export enum ParentescoType {
  PAI = 'Pai',
  MAE = 'Mãe',
  AVO = 'Avô',
  AVOA = 'Avó',
  TIO = 'Tio',
  TIA = 'Tia',
  RESPONSAVEL_LEGAL = 'Responsável Legal',
  OUTRO = 'Outro',
}

@Entity('responsaveis')
export class Responsavel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  nome: string;

  @Column({ type: 'enum', enum: ParentescoType })
  parentesco: ParentescoType;

  @Column({ type: 'varchar', length: 20 })
  telefone: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  email?: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  whatsapp?: string;

  @Column({ type: 'boolean', default: false })
  principal: boolean;

  @Column({ type: 'uuid' })
  alunoId: string;

  @ManyToOne(() => Aluno, (aluno) => aluno.responsaveis, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'alunoId' })
  aluno: Aluno;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;
}
