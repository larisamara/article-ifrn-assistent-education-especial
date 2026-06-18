import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Turma } from './turma.entity';
import { Aluno } from '../aluno/aluno.entity';
import { TurmaService } from './turma.service';
import { TurmaController } from './turma.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Turma, Aluno])],
  controllers: [TurmaController],
  providers: [TurmaService],
  exports: [TurmaService],
})
export class TurmaModule {}
