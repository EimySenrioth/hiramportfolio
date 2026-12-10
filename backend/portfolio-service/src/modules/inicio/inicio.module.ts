import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { UpsertInicioHandler } from './commands/upsert-inicio.handler';
import { InicioUpdatedHandler } from './events/inicio-updated.handler';
import { InicioController } from './inicio.controller';
import { GetInicioHandler } from './queries/get-inicio.handler';

const QueryHandlers = [GetInicioHandler];
const CommandHandlers = [UpsertInicioHandler];
const EventHandlers = [InicioUpdatedHandler];

@Module({
  imports: [CqrsModule],
  controllers: [InicioController],
  providers: [...QueryHandlers, ...CommandHandlers, ...EventHandlers],
})
export class InicioModule {}
