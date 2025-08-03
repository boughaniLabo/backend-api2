import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

@Entity()
export class Assignment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  date: string; // ISO date string

  @Column()
  employeeId: number;

  @Column()
  taskId: number;

  @Column()
  quantity: number;
} 