import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EmployerController } from './employer.controller';
import { EmployerService } from './employer.services';
import { EmployerDao } from './employer.dao'; // Added this
import { Employer, EmployerSchema } from './employer.schema';
// Note: We do NOT need to import CreateEmployerDto here because 
// it's not a provider, but you can if you use it in this file.

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Employer.name, schema: EmployerSchema }]),
  ],
  controllers: [EmployerController],
  providers: [EmployerService, EmployerDao], 
  exports: [EmployerService, EmployerDao],   
})
export class EmployerModule {}