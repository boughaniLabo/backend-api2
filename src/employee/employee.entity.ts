import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { UserSettings } from './user-settings.entity';

@Entity()
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  function: string;

  @OneToOne(() => UserSettings, userSettings => userSettings.employee, { cascade: true, eager: true })
  userSettings: UserSettings;
} 