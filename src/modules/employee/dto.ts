import { IsEmail, IsEnum, IsNumber, Min, IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { EmployeeStatus } from '../../enums/status.enums';

export class CreateEmployeeDto {
  @IsString()
  @IsNotEmpty()
  fullName!: string; 

  @IsEmail()
  workEmail!: string; 

  @IsNumber()
  @Min(0, { message: 'Salary must not be a negative value' }) 
  salary!: number;

  @IsEnum(EmployeeStatus)
  status!: EmployeeStatus; 
}

export class UpdateEmployeeDto {
  @IsNumber()
  @IsOptional()
  @Min(0, { message: 'Salary must not be a negative value' }) 
  salary?: number;

  @IsEnum(EmployeeStatus)
  @IsOptional()
  status?: EmployeeStatus; 
}