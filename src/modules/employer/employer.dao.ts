import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Employer } from './employer.schema';
import { CreateEmployerDto } from './dto';

@Injectable()
export class EmployerDao {
  constructor(
    @InjectModel(Employer.name) private readonly employerModel: Model<Employer>,
  ) {}

  // Creates a new employer document
  async create(data: CreateEmployerDto): Promise<Employer> {
    const newEmployer = new this.employerModel(data);
    return newEmployer.save();
  }

  // Returns all employers (Plain objects via .lean())
  async findAll(): Promise<Employer[]> {
    return this.employerModel
      .find()
      .lean()
      .exec();
  }

  // Finds a specific employer by ID
  async findById(id: string): Promise<Employer | null> {
    return this.employerModel
      .findById(new Types.ObjectId(id))
      .lean()
      .exec();
  }

  // Updates an employer document
  async update(id: string, updateData: any): Promise<Employer | null> {
    return this.employerModel
      .findByIdAndUpdate(
        new Types.ObjectId(id),
        updateData,
        { new: true }
      )
      .lean()
      .exec();
  }
}