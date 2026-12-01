import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from './entities/etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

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

    async update(id: number, dto: UpdateEtudiantDto) {
    const etudiant = await this.repo.findOneBy({ id });
    if (!etudiant) throw new NotFoundException('Étudiant introuvable');
    
    // Fusionne les anciennes données avec les nouvelles
    this.repo.merge(etudiant, dto);
    return this.repo.save(etudiant);
  }

  async remove(id: number) {
    const etudiant = await this.repo.findOneBy({ id });
    if (!etudiant) throw new NotFoundException('Étudiant introuvable');
    
    await this.repo.remove(etudiant);
    return { message: `L'étudiant #${id} a été supprimé avec succès` };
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