import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from './entities/etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';

@Injectable()
export class EtudiantsService {
  constructor(
    @InjectRepository(Etudiant)
    private readonly repo: Repository<Etudiant>,
  ) {}

  async create(dto: CreateEtudiantDto) {
    const etudiant = this.repo.create(dto);
    return this.repo.save(etudiant);
  }

  findAll() {
    return this.repo.find({ 
      relations: { 
        inscriptions: { 
          cours: true 
        } 
      } 
    });
  }

  async findOne(id: number) {
    const etudiant = await this.repo.findOne({
      where: { id },
      relations: { 
        inscriptions: { 
          cours: true 
        } 
      },
    });
    if (!etudiant) throw new NotFoundException('Étudiant introuvable');
    return etudiant;
  }
}