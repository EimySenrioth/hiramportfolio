import { NotFoundException } from '@nestjs/common';
import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { TestingChangedEvent } from '../events/testing-changed.event';
import { DeleteTestingCommand } from './delete-testing.command';

@CommandHandler(DeleteTestingCommand)
export class DeleteTestingHandler
  implements ICommandHandler<DeleteTestingCommand>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(
    command: DeleteTestingCommand,
  ): Promise<{ deleted: true; id: string }> {
    const existing = await this.prisma.testingCase.findUnique({
      where: { id: command.id },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundException(
        `No se encontró el caso de testing: ${command.id}`,
      );
    }

    await this.prisma.testingCase.delete({ where: { id: command.id } });
    this.eventBus.publish(new TestingChangedEvent('deleted', command.id));
    return { deleted: true, id: command.id };
  }
}
