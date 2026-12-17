import { UpdateTestingDto } from '../dto/update-testing.dto';

export class UpdateTestingCommand {
  constructor(
    public readonly id: string,
    public readonly dto: UpdateTestingDto,
  ) {}
}
