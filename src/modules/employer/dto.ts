import { IsEnum, IsOptional, IsString, IsNotEmpty } from 'class-validator';
import { EmployerStatus } from '../../enums/status.enums';

export class CreateEmployerDto {
  @IsString()
  @IsNotEmpty()
  name!: string; // Official Company Name 

  @IsString()
  @IsNotEmpty()
  legalId!: string; // Government-issued Tax ID (Must be Unique) 

  @IsString()
  @IsOptional()
  industry?: string;

  @IsEnum(EmployerStatus)
  @IsOptional()
  status?: EmployerStatus; // Defaults to ACTIVE if not provided 
}