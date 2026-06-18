import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Responsavel } from './responsavel.entity';
import { CreateResponsavelDto } from './dto/create-responsavel.dto';
import { UpdateResponsavelDto } from './dto/update-responsavel.dto';

@Injectable()
export class ResponsavelService {
  constructor(
    @InjectRepository(Responsavel)
    private readonly responsavelRepository: Repository<Responsavel>,
  ) {}

  async create(alunoId: string, dto: CreateResponsavelDto): Promise<Responsavel> {
    if (dto.principal) {
      await this.unsetPrincipals(alunoId);
    }
    const responsavel = this.responsavelRepository.create({ ...dto, alunoId });
    return this.responsavelRepository.save(responsavel);
  }

  async findAll(alunoId: string): Promise<Responsavel[]> {
    return this.responsavelRepository.find({ where: { alunoId } });
  }

  async findOne(id: string): Promise<Responsavel> {
    const responsavel = await this.responsavelRepository.findOne({ where: { id } });
    if (!responsavel) {
      throw new NotFoundException('Responsável não encontrado');
    }
    return responsavel;
  }

  async update(id: string, dto: UpdateResponsavelDto): Promise<Responsavel> {
    const responsavel = await this.findOne(id);
    if (dto.principal) {
      await this.unsetPrincipals(responsavel.alunoId);
    }
    Object.assign(responsavel, dto);
    return this.responsavelRepository.save(responsavel);
  }

  async remove(id: string): Promise<void> {
    const responsavel = await this.findOne(id);
    await this.responsavelRepository.remove(responsavel);
  }

  async setPrincipal(id: string): Promise<Responsavel> {
    const responsavel = await this.findOne(id);
    await this.unsetPrincipals(responsavel.alunoId);
    responsavel.principal = true;
    return this.responsavelRepository.save(responsavel);
  }

  private async unsetPrincipals(alunoId: string): Promise<void> {
    await this.responsavelRepository.update({ alunoId }, { principal: false });
  }
}
