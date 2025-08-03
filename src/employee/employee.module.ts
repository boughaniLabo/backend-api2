import { Module } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { EmployeeController } from './employee.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from './employee.entity';
import { UserSettings } from './user-settings.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Employee, UserSettings])],
  providers: [EmployeeService],
  controllers: [EmployeeController]
})
export class EmployeeModule {}
