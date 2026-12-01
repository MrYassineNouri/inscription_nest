import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Inscription } from '../../inscriptions/entities/inscription.entity.js';

@Entity('etudiants')
export class Etudiant {
  @PrimaryGeneratedColumn() 
  id: number;

  @Column() 
  nom: string;

  @Column({ unique: true }) 
  email: string;

  // 1 Student can have many Inscriptions
  @OneToMany(() => Inscription, (inscription) => inscription.etudiant)
  inscriptions: Inscription[];
}