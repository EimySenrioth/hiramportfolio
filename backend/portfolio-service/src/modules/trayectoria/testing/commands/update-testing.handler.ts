import { NotFoundException } from '@nestjs/common';
import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { TestingCase } from '@prisma/client';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { slugify } from '../../../projects/utils/slugify.util';
import { TestingChangedEvent } from '../events/testing-changed.event';
import { UpdateTestingCommand } from './update-testing.command';

@CommandHandler(UpdateTestingCommand)
export class UpdateTestingHandler
  implements ICommandHandler<UpdateTestingCommand>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdateTestingCommand): Promise<TestingCase> {
    const { id, dto } = command;

    const existing = await this.prisma.testingCase.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`No se encontró el caso de testing: ${id}`);
    }

    const updated = await this.prisma.testingCase.update({
      where: { id },
      data: {
        ...(dto.slug !== undefined ? { slug: slugify(dto.slug) } : {}),
        ...(dto.title !== undefined ? { title: dto.title } : {}),
        ...(dto.date !== undefined ? { date: dto.date } : {}),
        ...(dto.testType !== undefined ? { testType: dto.testType } : {}),
        ...(dto.description !== undefined
          ? { description: dto.description }
          : {}),
        ...(dto.technologies !== undefined
          ? { technologies: dto.technologies }
          : {}),
        ...(dto.strategies !== undefined ? { strategies: dto.strategies } : {}),
        ...(dto.actionUrl !== undefined ? { actionUrl: dto.actionUrl } : {}),
        ...(dto.isPrivate !== undefined ? { isPrivate: dto.isPrivate } : {}),
        ...(dto.iconKey !== undefined ? { iconKey: dto.iconKey } : {}),
        ...(dto.rarity !== undefined ? { rarity: dto.rarity } : {}),
        ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
      },
    });

    this.eventBus.publish(new TestingChangedEvent('updated', updated.id));
    return updated;
  }
}
