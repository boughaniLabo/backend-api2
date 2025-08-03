import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './employee.entity';
import { UserSettings } from './user-settings.entity';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepo: Repository<Employee>,
    @InjectRepository(UserSettings)
    private userSettingsRepo: Repository<UserSettings>,
  ) {}

  create(data: Partial<Employee>) {
    const employee = this.employeeRepo.create(data);
    return this.employeeRepo.save(employee);
  }

  findAll() {
    return this.employeeRepo.find();
  }

  findOne(id: number) {
    return this.employeeRepo.findOne({ where: { id } });
  }

  update(id: number, data: Partial<Employee>) {
    return this.employeeRepo.update(id, data);
  }

  remove(id: number) {
    return this.employeeRepo.delete(id);
  }

  async getUserSettings(employeeId: number) {
    const employee = await this.employeeRepo.findOne({ where: { id: employeeId }, relations: ['userSettings'] });
    if (!employee) throw new Error('Employee not found');
    return employee.userSettings;
  }

  async updateUserSettings(employeeId: number, data: Partial<UserSettings>) {
    const employee = await this.employeeRepo.findOne({ where: { id: employeeId }, relations: ['userSettings'] });
    if (!employee) throw new Error('Employee not found');
    if (!employee.userSettings) {
      // Create new settings if not exist
      const newSettings = this.userSettingsRepo.create({ ...data, employee });
      await this.userSettingsRepo.save(newSettings);
      employee.userSettings = newSettings;
      await this.employeeRepo.save(employee);
      return newSettings;
    } else {
      // Update existing settings
      await this.userSettingsRepo.update(employee.userSettings.id, data);
      return this.userSettingsRepo.findOne({ where: { id: employee.userSettings.id } });
    }
  }
}
