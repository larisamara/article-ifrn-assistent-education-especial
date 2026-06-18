import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ResponsavelService } from './responsavel.service';
import { CreateResponsavelDto } from './dto/create-responsavel.dto';
import { UpdateResponsavelDto } from './dto/update-responsavel.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../usuario/usuario.entity';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class ResponsavelController {
  constructor(private readonly responsavelService: ResponsavelService) {}

  @Post('alunos/:alunoId/responsaveis')
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Param('alunoId', ParseUUIDPipe) alunoId: string,
    @Body() dto: CreateResponsavelDto,
  ) {
    return this.responsavelService.create(alunoId, dto);
  }

  @Get('alunos/:alunoId/responsaveis')
  async findAll(@Param('alunoId', ParseUUIDPipe) alunoId: string) {
    return this.responsavelService.findAll(alunoId);
  }

  @Get('responsaveis/:id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.responsavelService.findOne(id);
  }

  @Patch('responsaveis/:id')
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateResponsavelDto,
  ) {
    return this.responsavelService.update(id, dto);
  }

  @Delete('responsaveis/:id')
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.responsavelService.remove(id);
  }

  @Patch('responsaveis/:id/principal')
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  async setPrincipal(@Param('id', ParseUUIDPipe) id: string) {
    return this.responsavelService.setPrincipal(id);
  }
}
