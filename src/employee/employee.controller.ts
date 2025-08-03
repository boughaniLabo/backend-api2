import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('employees')
@UseGuards(JwtAuthGuard)
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  @Post()
  create(@Body() body) {
    return this.employeeService.create(body);
  }

  @Get()
  findAll() {
    return this.employeeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employeeService.findOne(Number(id));
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.employeeService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.employeeService.remove(Number(id));
  }

  @Get(':id/settings')
  getUserSettings(@Param('id') id: string) {
    return this.employeeService.getUserSettings(Number(id));
  }

  @Put(':id/settings')
  updateUserSettings(@Param('id') id: string, @Body() body) {
    return this.employeeService.updateUserSettings(Number(id), body);
  }
}
