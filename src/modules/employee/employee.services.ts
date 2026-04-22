import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { EmployeeDao } from './employee.dao';
import { CreateEmployeeDto, UpdateEmployeeDto } from './dto';
import { Employee } from './employee.schema';

@Injectable()
export class EmployeeService {
  constructor(private readonly employeeDao: EmployeeDao) {}

  async createEmployee(employerId: string, data: CreateEmployeeDto): Promise<Employee> {
    try {
      return await this.employeeDao.create(employerId, data);
    } catch (error: unknown) {
      // Logic: Tell TypeScript this error has a 'code' property
      if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
        throw new ConflictException('Work email already exists globally'); 
      }
      throw error;
    }
  }

  async getAllEmployees(employerId: string): Promise<Employee[]> {
    return this.employeeDao.findAll(employerId); 
  }

  async getEmployeeById(employerId: string, employeeId: string): Promise<Employee> {
    const employee = await this.employeeDao.findOne(employerId, employeeId); 
    
    if (!employee) {
      throw new NotFoundException('Employee not found for this employer'); 
    }
    return employee;
  }

  async updateEmployee(
    employerId: string, 
    employeeId: string, 
    updateData: UpdateEmployeeDto
  ): Promise<Employee> {
    const updatedEmployee = await this.employeeDao.update(employerId, employeeId, updateData); 
    
    if (!updatedEmployee) {
      throw new NotFoundException('Employee not found or unauthorized update'); 
    }
    return updatedEmployee;
  }
}