import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CreateTestingHandler } from './commands/create-testing.handler';
import { DeleteTestingHandler } from './commands/delete-testing.handler';
import { UpdateTestingHandler } from './commands/update-testing.handler';
import { TestingChangedHandler } from './events/testing-changed.handler';
import { GetTestingCasesHandler } from './queries/get-testing-cases.handler';
import { TestingController } from './testing.controller';

const CommandHandlers = [
  CreateTestingHandler,
  UpdateTestingHandler,
  DeleteTestingHandler,
];

const QueryHandlers = [GetTestingCasesHandler];
const EventHandlers = [TestingChangedHandler];

@Module({
  imports: [CqrsModule],
  controllers: [TestingController],
  providers: [...CommandHandlers, ...QueryHandlers, ...EventHandlers],
})
export class TestingModule {}
