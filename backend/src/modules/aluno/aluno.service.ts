import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Aluno, AlunoStatus, TipoNEE } from './aluno.entity';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';
import { Responsavel } from '../responsavel/responsavel.entity';

@Injectable()
export class AlunoService {
  constructor(
    @InjectRepository(Aluno)
    private readonly alunoRepository: Repository<Aluno>,
    @InjectRepository(Responsavel)
    private readonly responsavelRepository: Repository<Responsavel>,
  ) {}

  async create(dto: CreateAlunoDto): Promise<Aluno> {
    const existing = await this.alunoRepository.findOne({ where: { matricula: dto.matricula } });
    if (existing) {
      throw new ConflictException('Matrícula já cadastrada');
    }

    let responsaveisData: Partial<Responsavel>[] = [];
    if (dto.responsaveis && dto.responsaveis.length > 0) {
      responsaveisData = dto.responsaveis.map((r) => ({
        ...r,
        principal: r.principal ?? false
      }));

      const hasPrincipal = responsaveisData.some(r => r.principal);
      if (!hasPrincipal) {
        responsaveisData[0].principal = true;
      } else {
        let found = false;
        for (const r of responsaveisData) {
          if (r.principal) {
            if (found) {
              r.principal = false;
            } else {
              found = true;
            }
          }
        }
      }
    }

    const { responsaveis, ...alunoData } = dto;
    const aluno = this.alunoRepository.create({
      ...alunoData,
      dataNascimento: new Date(alunoData.dataNascimento),
    });

    const savedAluno = await this.alunoRepository.save(aluno);

    if (responsaveisData.length > 0) {
      const entities = responsaveisData.map(r => this.responsavelRepository.create({
        ...r,
        alunoId: savedAluno.id
      }));
      savedAluno.responsaveis = await this.responsavelRepository.save(entities);
    } else {
      savedAluno.responsaveis = [];
    }

    return savedAluno;
  }

  async findAll(
    page = 1,
    limit = 10,
    filters?: { nome?: string; tipoNEE?: string; serie?: string; status?: string; escola?: string }
  ): Promise<{ data: Aluno[]; total: number; page: number; limit: number }> {
    const query = this.alunoRepository.createQueryBuilder('aluno')
      .leftJoinAndSelect('aluno.responsaveis', 'responsaveis');

    if (filters) {
      if (filters.nome) {
        query.andWhere('aluno.nome ILIKE :nome', { nome: `%${filters.nome}%` });
      }
      if (filters.tipoNEE) {
        query.andWhere('aluno.tipoNEE = :tipoNEE', { tipoNEE: filters.tipoNEE });
      }
      if (filters.serie) {
        query.andWhere('aluno.serie = :serie', { serie: filters.serie });
      }
      if (filters.status) {
        query.andWhere('aluno.status = :status', { status: filters.status });
      }
      if (filters.escola) {
        query.andWhere('aluno.escola ILIKE :escola', { escola: `%${filters.escola}%` });
      }
    }

    const skip = (page - 1) * limit;
    query.skip(skip).take(limit);

    const [data, total] = await query.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
    };
  }

  async findOne(id: string): Promise<Aluno> {
    const aluno = await this.alunoRepository.findOne({
      where: { id },
      relations: ['responsaveis', 'turmas']
    });
    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }
    return aluno;
  }

  async update(id: string, dto: UpdateAlunoDto): Promise<Aluno> {
    const aluno = await this.findOne(id);

    if (dto.matricula && dto.matricula !== aluno.matricula) {
      const existing = await this.alunoRepository.findOne({ where: { matricula: dto.matricula } });
      if (existing) {
        throw new ConflictException('Matrícula já cadastrada');
      }
    }

    const { responsaveis, ...alunoData } = dto;
    Object.assign(aluno, {
      ...alunoData,
      dataNascimento: alunoData.dataNascimento ? new Date(alunoData.dataNascimento) : aluno.dataNascimento,
    });

    const savedAluno = await this.alunoRepository.save(aluno);

    if (responsaveis) {
      await this.responsavelRepository.delete({ alunoId: id });
      
      const responsaveisData = responsaveis.map((r) => ({
        ...r,
        principal: r.principal ?? false
      }));

      const hasPrincipal = responsaveisData.some(r => r.principal);
      if (!hasPrincipal && responsaveisData.length > 0) {
        responsaveisData[0].principal = true;
      } else if (responsaveisData.length > 0) {
        let found = false;
        for (const r of responsaveisData) {
          if (r.principal) {
            if (found) {
              r.principal = false;
            } else {
              found = true;
            }
          }
        }
      }

      const entities = responsaveisData.map(r => this.responsavelRepository.create({
        ...r,
        alunoId: id
      }));
      savedAluno.responsaveis = await this.responsavelRepository.save(entities);
    }

    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const aluno = await this.findOne(id);

    if (aluno.turmas && aluno.turmas.length > 0) {
      throw new BadRequestException('Aluno possui turmas ativas e não pode ser desativado/removido.');
    }

    aluno.status = AlunoStatus.INATIVO;
    await this.alunoRepository.save(aluno);
  }

  async findByTurma(turmaId: string): Promise<Aluno[]> {
    return this.alunoRepository.find({
      relations: ['responsaveis'],
      where: {
        turmas: { id: turmaId }
      }
    });
  }

  async search(term: string): Promise<Aluno[]> {
    return this.alunoRepository.find({
      relations: ['responsaveis'],
      where: [
        { nome: Like(`%${term}%`) },
        { matricula: Like(`%${term}%`) }
      ]
    });
  }
}
