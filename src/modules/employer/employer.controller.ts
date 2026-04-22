import { Body, Controller, Post, Get, Param } from '@nestjs/common';
import { EmployerService } from './employer.services';
import { CreateEmployerDto } from './dto';

@Controller('employers')
export class EmployerController {
  constructor(private readonly employerService: EmployerService) {}

  @Post()
  async create(@Body() createEmployerDto: CreateEmployerDto) {
    return this.employerService.createEmployer(createEmployerDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.employerService.getEmployerById(id);
  }
}