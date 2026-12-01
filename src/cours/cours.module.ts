import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursService } from './cours.service.js';
import { CoursController } from './cours.controller.js';
import { Cours } from './entities/cours.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Cours])],
  controllers: [CoursController],
  providers: [CoursService],
})
export class CoursModule {}