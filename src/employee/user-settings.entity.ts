import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { Employee } from './employee.entity';

@Entity()
export class UserSettings {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  degree: string;

  @Column()
  specialite: string;

  @Column()
  level: string;

  @OneToOne(() => Employee)
  @JoinColumn()
  employee: Employee;
} 