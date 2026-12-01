import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InscriptionsService } from './inscriptions.service.js';
import { InscriptionsController } from './inscriptions.controller.js';
import { Inscription } from './entities/inscription.entity.js';
import { Etudiant } from '../etudiants/entities/etudiant.entity.js';
import { Cours } from '../cours/entities/cours.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Inscription, Etudiant, Cours])],
  controllers: [InscriptionsController],
  providers: [InscriptionsService],
})
export class InscriptionsModule {}