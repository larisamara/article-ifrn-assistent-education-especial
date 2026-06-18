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
import { AlunoService } from './aluno.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../usuario/usuario.entity';

@Controller('alunos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AlunoController {
  constructor(private readonly alunoService: AlunoService) {}

  @Post()
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateAlunoDto) {
    return this.alunoService.create(dto);
  }

  @Get()
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('nome') nome?: string,
    @Query('tipoNEE') tipoNEE?: string,
    @Query('serie') serie?: string,
    @Query('status') status?: string,
    @Query('escola') escola?: string,
  ) {
    return this.alunoService.findAll(page, limit, { nome, tipoNEE, serie, status, escola });
  }

  @Get('search')
  async search(@Query('term') term: string) {
    return this.alunoService.search(term || '');
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.alunoService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.COORDENADOR, UserRole.GESTOR)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAlunoDto,
  ) {
    return this.alunoService.update(id, dto);
  }

  @Delete(':id')
  @Roles(UserRole.GESTOR)
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.alunoService.remove(id);
  }
}
