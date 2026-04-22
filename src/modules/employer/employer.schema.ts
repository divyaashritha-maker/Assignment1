import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { EmployerStatus } from '../../enums/status.enums'; 

@Schema({ timestamps: true })
export class Employer extends Document {
  @Prop({ required: true })
  name!: string; // Official Company Name 

  @Prop({ required: true, unique: true })
  legalId!: string; // Government-issued Tax ID 

  @Prop()
  industry?: string; // Optional Sector 

  @Prop({ 
    type: String, 
    enum: EmployerStatus, 
    default: EmployerStatus.ACTIVE 
  })
  status!: EmployerStatus; // ACTIVE, SUSPENDED, INACTIVE 
}

export const EmployerSchema = SchemaFactory.createForClass(Employer);