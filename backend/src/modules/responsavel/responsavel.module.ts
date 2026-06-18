import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Responsavel } from './responsavel.entity';
import { ResponsavelService } from './responsavel.service';
import { ResponsavelController } from './responsavel.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Responsavel])],
  controllers: [ResponsavelController],
  providers: [ResponsavelService],
  exports: [ResponsavelService],
})
export class ResponsavelModule {}
