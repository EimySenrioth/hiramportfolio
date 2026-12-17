import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { TestingCase } from '@prisma/client';
import { CreateTestingCommand } from './commands/create-testing.command';
import { DeleteTestingCommand } from './commands/delete-testing.command';
import { UpdateTestingCommand } from './commands/update-testing.command';
import { CreateTestingDto } from './dto/create-testing.dto';
import { UpdateTestingDto } from './dto/update-testing.dto';
import { GetTestingCasesQuery } from './queries/get-testing-cases.query';

@Controller('portfolio/testing')
export class TestingController {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getTestingCases(): Promise<TestingCase[]> {
    return this.queryBus.execute(new GetTestingCasesQuery());
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createTestingCase(@Body() dto: CreateTestingDto): Promise<TestingCase> {
    return this.commandBus.execute(new CreateTestingCommand(dto));
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async updateTestingCase(
    @Param('id') id: string,
    @Body() dto: UpdateTestingDto,
  ): Promise<TestingCase> {
    return this.commandBus.execute(new UpdateTestingCommand(id, dto));
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteTestingCase(
    @Param('id') id: string,
  ): Promise<{ deleted: true; id: string }> {
    return this.commandBus.execute(new DeleteTestingCommand(id));
  }
}
