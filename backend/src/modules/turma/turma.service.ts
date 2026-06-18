import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Turma } from './turma.entity';
import { Aluno } from '../aluno/aluno.entity';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';

@Injectable()
export class TurmaService {
  constructor(
    @InjectRepository(Turma)
    private readonly turmaRepository: Repository<Turma>,
    @InjectRepository(Aluno)
    private readonly alunoRepository: Repository<Aluno>,
  ) {}

  async create(dto: CreateTurmaDto): Promise<Turma> {
    const { alunoIds, ...turmaData } = dto;

    const turma = this.turmaRepository.create(turmaData);

    if (alunoIds && alunoIds.length > 0) {
      const alunos = await this.alunoRepository.findBy({ id: In(alunoIds) });
      if (alunos.length !== alunoIds.length) {
        throw new NotFoundException('Um ou mais alunos não foram encontrados');
      }
      turma.alunos = alunos;
    } else {
      turma.alunos = [];
    }

    return this.turmaRepository.save(turma);
  }

  async findAll(
    page = 1,
    limit = 10,
    filters?: { nome?: string; serie?: string; turno?: string; escola?: string; anoLetivo?: string },
  ): Promise<{ data: Turma[]; total: number; page: number; limit: number }> {
    const query = this.turmaRepository.createQueryBuilder('turma')
      .leftJoinAndSelect('turma.professor', 'professor')
      .leftJoinAndSelect('turma.alunos', 'alunos');

    if (filters) {
      if (filters.nome) {
        query.andWhere('turma.nome ILIKE :nome', { nome: `%${filters.nome}%` });
      }
      if (filters.serie) {
        query.andWhere('turma.serie = :serie', { serie: filters.serie });
      }
      if (filters.turno) {
        query.andWhere('turma.turno = :turno', { turno: filters.turno });
      }
      if (filters.escola) {
        query.andWhere('turma.escola ILIKE :escola', { escola: `%${filters.escola}%` });
      }
      if (filters.anoLetivo) {
        query.andWhere('turma.anoLetivo = :anoLetivo', { anoLetivo: filters.anoLetivo });
      }
    }

    const skip = (page - 1) * limit;
    query.skip(skip).take(limit);

    const [data, total] = await query.getManyAndCount();

    return { data, total, page, limit };
  }

  async findOne(id: string): Promise<Turma> {
    const turma = await this.turmaRepository.findOne({
      where: { id },
      relations: ['professor', 'alunos'],
    });
    if (!turma) {
      throw new NotFoundException('Turma não encontrada');
    }
    return turma;
  }

  async update(id: string, dto: UpdateTurmaDto): Promise<Turma> {
    const turma = await this.findOne(id);

    const { alunoIds, ...turmaData } = dto;
    Object.assign(turma, turmaData);

    if (alunoIds !== undefined) {
      if (alunoIds.length > 0) {
        const alunos = await this.alunoRepository.findBy({ id: In(alunoIds) });
        if (alunos.length !== alunoIds.length) {
          throw new NotFoundException('Um ou mais alunos não foram encontrados');
        }
        turma.alunos = alunos;
      } else {
        turma.alunos = [];
      }
    }

    await this.turmaRepository.save(turma);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const turma = await this.findOne(id);
    await this.turmaRepository.remove(turma);
  }

  async addAluno(turmaId: string, alunoId: string): Promise<Turma> {
    const turma = await this.findOne(turmaId);

    const aluno = await this.alunoRepository.findOne({ where: { id: alunoId } });
    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    const alreadyExists = turma.alunos.some((a) => a.id === alunoId);
    if (!alreadyExists) {
      turma.alunos.push(aluno);
      await this.turmaRepository.save(turma);
    }

    return this.findOne(turmaId);
  }

  async removeAluno(turmaId: string, alunoId: string): Promise<Turma> {
    const turma = await this.findOne(turmaId);

    const alunoIndex = turma.alunos.findIndex((a) => a.id === alunoId);
    if (alunoIndex === -1) {
      throw new NotFoundException('Aluno não encontrado nesta turma');
    }

    turma.alunos.splice(alunoIndex, 1);
    await this.turmaRepository.save(turma);

    return this.findOne(turmaId);
  }
}
