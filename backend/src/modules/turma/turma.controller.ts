import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
  DefaultValuePipe,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { TurmaService } from './turma.service';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../usuario/usuario.entity';

@Controller('turmas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TurmaController {
  constructor(private readonly turmaService: TurmaService) {}

  @Post()
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateTurmaDto) {
    return this.turmaService.create(dto);
  }

  @Get()
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('nome') nome?: string,
    @Query('serie') serie?: string,
    @Query('turno') turno?: string,
    @Query('escola') escola?: string,
    @Query('anoLetivo') anoLetivo?: string,
  ) {
    return this.turmaService.findAll(page, limit, { nome, serie, turno, escola, anoLetivo });
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.turmaService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTurmaDto,
  ) {
    return this.turmaService.update(id, dto);
  }

  @Delete(':id')
  @Roles(UserRole.GESTOR)
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.turmaService.remove(id);
  }

  @Post(':id/alunos/:alunoId')
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  async addAluno(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('alunoId', ParseUUIDPipe) alunoId: string,
  ) {
    return this.turmaService.addAluno(id, alunoId);
  }

  @Delete(':id/alunos/:alunoId')
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeAluno(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('alunoId', ParseUUIDPipe) alunoId: string,
  ) {
    return this.turmaService.removeAluno(id, alunoId);
  }
}
