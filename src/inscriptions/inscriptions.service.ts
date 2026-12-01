import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inscription } from './entities/inscription.entity';
import { Etudiant } from '../etudiants/entities/etudiant.entity';
import { Cours } from '../cours/entities/cours.entity';
import { CreateInscriptionDto } from './dto/create-inscription.dto';

@Injectable()
export class InscriptionsService {
  constructor(
    @InjectRepository(Inscription)
    private readonly repo: Repository<Inscription>,
    @InjectRepository(Etudiant)
    private readonly etudiantRepo: Repository<Etudiant>,
    @InjectRepository(Cours)
    private readonly coursRepo: Repository<Cours>,
  ) {}

  async create(dto: CreateInscriptionDto) {
    const etudiant = await this.etudiantRepo.findOneBy({ id: dto.etudiantId });
    if (!etudiant) throw new NotFoundException('Étudiant introuvable');

    const cours = await this.coursRepo.findOneBy({ id: dto.coursId });
    if (!cours) throw new NotFoundException('Cours introuvable');

    const inscription = this.repo.create({
      date: dto.date,
      etudiant,
      cours,
    });
    return this.repo.save(inscription);
  }

  findAll() {
    return this.repo.find({ 
      relations: { 
        etudiant: true, 
        cours: true 
      } 
    });
  }
}