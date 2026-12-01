import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inscription } from './entities/inscription.entity';
import { Etudiant } from '../etudiants/entities/etudiant.entity';
import { Cours } from '../cours/entities/cours.entity';
import { CreateInscriptionDto } from './dto/create-inscription.dto';
import { UpdateInscriptionDto } from './dto/update-inscription.dto';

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

    async findOne(id: number) {
    const inscription = await this.repo.findOne({
      where: { id },
      relations: { 
        etudiant: true, 
        cours: true 
      },
    });
    if (!inscription) throw new NotFoundException('Inscription introuvable');
    return inscription;
  }
  
    async update(id: number, dto: UpdateInscriptionDto) {
    const inscription = await this.repo.findOneBy({ id });
    if (!inscription) throw new NotFoundException('Inscription introuvable');

    // Si l'utilisateur change l'étudiant, on vérifie qu'il existe
    if (dto.etudiantId) {
      const etudiant = await this.etudiantRepo.findOneBy({ id: dto.etudiantId });
      if (!etudiant) throw new NotFoundException('Étudiant introuvable');
      inscription.etudiant = etudiant;
    }

    // Si l'utilisateur change le cours, on vérifie qu'il existe
    if (dto.coursId) {
      const cours = await this.coursRepo.findOneBy({ id: dto.coursId });
      if (!cours) throw new NotFoundException('Cours introuvable');
      inscription.cours = cours;
    }

    if (dto.date) {
      inscription.date = dto.date;
    }

    return this.repo.save(inscription);
  }

  async remove(id: number) {
    const inscription = await this.repo.findOneBy({ id });
    if (!inscription) throw new NotFoundException('Inscription introuvable');
    
    await this.repo.remove(inscription);
    return { message: `L'inscription #${id} a été supprimée avec succès` };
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