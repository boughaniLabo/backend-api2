import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Assignment } from './assignment.entity';

@Injectable()
export class AssignmentService {
  constructor(
    @InjectRepository(Assignment)
    private assignmentRepo: Repository<Assignment>,
  ) {}

  create(data: Partial<Assignment>) {
    const assignment = this.assignmentRepo.create(data);
    return this.assignmentRepo.save(assignment);
  }

  findAll() {
    return this.assignmentRepo.find();
  }

  findOne(id: number) {
    return this.assignmentRepo.findOne({ where: { id } });
  }

  update(id: number, data: Partial<Assignment>) {
    return this.assignmentRepo.update(id, data);
  }

  remove(id: number) {
    return this.assignmentRepo.delete(id);
  }

  // Find all assignments for an employee on a specific date
  findByEmployeeAndDate(employeeId: number, date: string) {
    return this.assignmentRepo.find({ where: { employeeId, date } });
  }

  findByDate(date: string) {
    return this.assignmentRepo.find({ where: { date } });
  }

  findByEmployeeAndDateRange(employeeId: number, startDate: string, endDate: string) {
    return this.assignmentRepo.find({
      where: {
        employeeId,
        date: Between(startDate, endDate),
      },
    });
  }
}
