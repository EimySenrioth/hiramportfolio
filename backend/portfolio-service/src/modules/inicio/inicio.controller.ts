import { Body, Controller, Get, HttpCode, HttpStatus, Put } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { InicioProfile } from '@prisma/client';
import { UpsertInicioCommand } from './commands/upsert-inicio.command';
import { UpsertInicioDto } from './dto/upsert-inicio.dto';
import { GetInicioQuery } from './queries/get-inicio.query';

@Controller('portfolio/inicio')
export class InicioController {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getInicio(): Promise<InicioProfile> {
    return this.queryBus.execute(new GetInicioQuery());
  }

  @Put()
  @HttpCode(HttpStatus.OK)
  async upsertInicio(@Body() dto: UpsertInicioDto): Promise<InicioProfile> {
    return this.commandBus.execute(new UpsertInicioCommand(dto));
  }
}
