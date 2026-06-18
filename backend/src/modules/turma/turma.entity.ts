import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, ManyToMany, JoinTable, JoinColumn } from 'typeorm';
import { Usuario } from '../usuario/usuario.entity';
import { Aluno } from '../aluno/aluno.entity';

@Entity('turmas')
export class Turma {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  nome: string;

  @Column({ type: 'varchar', length: 50 })
  serie: string;

  @Column({ type: 'varchar', length: 20 })
  turno: string;

  @Column({ type: 'varchar', length: 150 })
  escola: string;

  @Column({ type: 'varchar', length: 10, name: 'ano_letivo' })
  anoLetivo: string;

  @Column({ type: 'uuid' })
  professorId: string;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'professorId' })
  professor: Usuario;

  @ManyToMany(() => Aluno, (aluno) => aluno.turmas)
  @JoinTable({
    name: 'turma_alunos',
    joinColumn: { name: 'turmaId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'alunoId', referencedColumnName: 'id' },
  })
  alunos: Aluno[];

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;
}
