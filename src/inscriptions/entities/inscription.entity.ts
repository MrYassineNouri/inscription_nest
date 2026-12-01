import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Etudiant } from '../../etudiants/entities/etudiant.entity.js';
import { Cours } from '../../cours/entities/cours.entity.js';

@Entity('cours_etudiant')
export class Inscription {
  @PrimaryGeneratedColumn() 
  id: number;

  // The specific attribute from your diagram
  @Column({ type: 'date' }) 
  date: string;

  // Many Inscriptions belong to 1 Student
  @ManyToOne(() => Etudiant, (etudiant) => etudiant.inscriptions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'etudiantId' })
  etudiant: Etudiant;
  
  @Column() 
  etudiantId: number;

  // Many Inscriptions belong to 1 Course
  @ManyToOne(() => Cours, (cours) => cours.inscriptions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'coursId' })
  cours: Cours;
  
  @Column() 
  coursId: number;
}