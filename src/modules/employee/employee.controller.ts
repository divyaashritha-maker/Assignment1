import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { EmployeeService } from './employee.services';
import { CreateEmployeeDto, UpdateEmployeeDto } from './dto';

@Controller('employers/:employerId/employees')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  // POST /employers/:employerId/employees
  @Post()
  async create(
    @Param('employerId') employerId: string,
    @Body() createEmployeeDto: CreateEmployeeDto,
  ) {
    // Input Integrity: the employerId comes from the URL, not the client body
    return this.employeeService.createEmployee(employerId, createEmployeeDto);
  }

  // GET /employers/:employerId/employees
  @Get()
  async findAll(@Param('employerId') employerId: string) {
    return this.employeeService.getAllEmployees(employerId);
  }

  // GET /employers/:employerId/employees/:employeeId
  @Get(':employeeId')
  async findOne(
    @Param('employerId') employerId: string,
    @Param('employeeId') employeeId: string,
  ) {
    // Access Control: Service will throw 404 if employerId/employeeId don't match
    return this.employeeService.getEmployeeById(employerId, employeeId);
  }

  // PATCH /employers/:employerId/employees/:employeeId
  @Patch(':employeeId')
  async update(
    @Param('employerId') employerId: string,
    @Param('employeeId') employeeId: string,
    @Body() updateEmployeeDto: UpdateEmployeeDto,
  ) {
    return this.employeeService.updateEmployee(employerId, employeeId, updateEmployeeDto);
  }
}