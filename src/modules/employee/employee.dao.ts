import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Employee } from './employee.schema';
import { CreateEmployeeDto } from './dto';

@Injectable()
export class EmployeeDao {
  constructor(
    @InjectModel(Employee.name) private readonly employeeModel: Model<Employee>,
  ) {}

  // Input Integrity: employerId is set by the system context, not the user [cite: 19]
  async create(employerId: string, data: CreateEmployeeDto): Promise<Employee> {
    const newEmployee = new this.employeeModel({
      ...data,
      employerId: new Types.ObjectId(employerId),
    });
    return newEmployee.save();
  }

  // TC-03: Scope Restricted - ensures isolation 
  async findAll(employerId: string): Promise<Employee[]> {
    return this.employeeModel
      .find({ employerId: new Types.ObjectId(employerId) }) 
      .lean() 
      .exec();
  }

  // Access Control: Must match BOTH IDs to succeed
  async findOne(employerId: string, employeeId: string): Promise<Employee | null> {
    return this.employeeModel
      .findOne({
        _id: new Types.ObjectId(employeeId),
        employerId: new Types.ObjectId(employerId),
      })
      .lean() 
      .exec();
  }

  // The "Where" Rule applied to updates 
  async update(
    employerId: string, 
    employeeId: string, 
    updateData: any
  ): Promise<Employee | null> {
    return this.employeeModel
      .findOneAndUpdate(
        { 
          _id: new Types.ObjectId(employeeId), 
          employerId: new Types.ObjectId(employerId) 
        },
        updateData,
        { new: true }
      )
      .lean() 
      .exec();
  }
}