import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Inscription } from '../../inscriptions/entities/inscription.entity.js';

@Entity('cours')
export class Cours {
  @PrimaryGeneratedColumn() 
  id: number;

  @Column() 
  titre: string;

  // 1 Course can have many Inscriptions
  @OneToMany(() => Inscription, (inscription) => inscription.cours)
  inscriptions: Inscription[];
}