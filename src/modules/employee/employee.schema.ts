import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { EmployeeStatus } from '../../enums/status.enums';

@Schema({ timestamps: true })
export class Employee extends Document {
  @Prop({ 
    type: Types.ObjectId, 
    ref: 'Employer', 
    required: true, 
    index: true 
  })
  employerId!: Types.ObjectId; 

  @Prop({ required: true })
  fullName!: string; 

  @Prop({ required: true, unique: true })
  workEmail!: string; 

  @Prop({ required: true, min: 0 })
  salary!: number; 

  @Prop({ 
    type: String, 
    enum: EmployeeStatus, 
    default: EmployeeStatus.ONBOARDING 
  })
  status!: EmployeeStatus; 
}

export const EmployeeSchema = SchemaFactory.createForClass(Employee);