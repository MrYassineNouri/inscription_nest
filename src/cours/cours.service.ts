import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cours } from './entities/cours.entity';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours)
    private readonly repo: Repository<Cours>,
  ) {}

  async create(dto: CreateCoursDto) {
    const cours = this.repo.create(dto);
    return this.repo.save(cours);
  }

    async update(id: number, dto: UpdateCoursDto) {
    const cours = await this.repo.findOneBy({ id });
    if (!cours) throw new NotFoundException('Cours introuvable');
    
    this.repo.merge(cours, dto);
    return this.repo.save(cours);
  }

  async remove(id: number) {
    const cours = await this.repo.findOneBy({ id });
    if (!cours) throw new NotFoundException('Cours introuvable');
    
    await this.repo.remove(cours);
    return { message: `Le cours #${id} a été supprimé avec succès` };
  }
  
  findAll() {
    return this.repo.find({ 
      relations: { 
        inscriptions: { 
          etudiant: true 
        } 
      } 
    });
  }

  async findOne(id: number) {
    const cours = await this.repo.findOne({
      where: { id },
      relations: { 
        inscriptions: { 
          etudiant: true 
        } 
      },
    });
    if (!cours) throw new NotFoundException('Cours introuvable');
    return cours;
  }
}