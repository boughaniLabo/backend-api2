import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('assignments')
@UseGuards(JwtAuthGuard)
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  @Post()
  create(@Body() body) {
    return this.assignmentService.create(body);
  }

  @Get()
  findAll() {
    return this.assignmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.assignmentService.findOne(Number(id));
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.assignmentService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.assignmentService.remove(Number(id));
  }

  @Get('employee/:employeeId/date/:date')
  findByEmployeeAndDate(@Param('employeeId') employeeId: string, @Param('date') date: string) {
    return this.assignmentService.findByEmployeeAndDate(Number(employeeId), date);
  }

  @Get('date/:date')
  findByDate(@Param('date') date: string) {
    return this.assignmentService.findByDate(date);
  }

  @Get('employee/:employeeId/from/:startDate/to/:endDate')
  findByEmployeeAndDateRange(
    @Param('employeeId') employeeId: string,
    @Param('startDate') startDate: string,
    @Param('endDate') endDate: string,
  ) {
    return this.assignmentService.findByEmployeeAndDateRange(Number(employeeId), startDate, endDate);
  }
}
