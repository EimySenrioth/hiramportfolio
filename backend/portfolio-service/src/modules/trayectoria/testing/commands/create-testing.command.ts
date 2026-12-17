import { CreateTestingDto } from '../dto/create-testing.dto';

export class CreateTestingCommand {
  constructor(public readonly dto: CreateTestingDto) {}
}
