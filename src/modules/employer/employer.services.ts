import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { EmployerDao } from './employer.dao';
import { CreateEmployerDto } from './dto';
import { Employer } from './employer.schema';

@Injectable()
export class EmployerService {
  constructor(private readonly employerDao: EmployerDao) {}

  async createEmployer(data: CreateEmployerDto): Promise<Employer> {
    try {
      return await this.employerDao.create(data);
    } catch (error: unknown) {
      // Safe check for MongoDB duplicate key error (11000)
      if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
        throw new ConflictException('Employer with this legalId already exists'); // [cite: 10, 25]
      }
      throw error;
    }
  }

  async getEmployerById(id: string): Promise<Employer> {
    const employer = await this.employerDao.findById(id);
    if (!employer) {
      throw new NotFoundException('Employer not found'); // [cite: 24, 25]
    }
    return employer;
  }
}