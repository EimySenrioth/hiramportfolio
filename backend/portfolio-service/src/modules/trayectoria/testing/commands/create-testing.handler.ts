import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { TestingCase } from '@prisma/client';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { slugify } from '../../../projects/utils/slugify.util';
import { TestingChangedEvent } from '../events/testing-changed.event';
import { CreateTestingCommand } from './create-testing.command';

@CommandHandler(CreateTestingCommand)
export class CreateTestingHandler
  implements ICommandHandler<CreateTestingCommand>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateTestingCommand): Promise<TestingCase> {
    const { dto } = command;
    const slug = dto.slug ? slugify(dto.slug) : slugify(dto.title);

    const record = await this.prisma.testingCase.upsert({
      where: { slug },
      update: {
        title: dto.title,
        date: dto.date,
        testType: dto.testType,
        description: dto.description,
        technologies: dto.technologies,
        strategies: dto.strategies,
        actionUrl: dto.actionUrl ?? null,
        isPrivate: dto.isPrivate ?? false,
        iconKey: dto.iconKey,
        rarity: dto.rarity ?? 'cyan',
        sortOrder: dto.sortOrder ?? 0,
      },
      create: {
        slug,
        title: dto.title,
        date: dto.date,
        testType: dto.testType,
        description: dto.description,
        technologies: dto.technologies,
        strategies: dto.strategies,
        actionUrl: dto.actionUrl ?? null,
        isPrivate: dto.isPrivate ?? false,
        iconKey: dto.iconKey,
        rarity: dto.rarity ?? 'cyan',
        sortOrder: dto.sortOrder ?? 0,
      },
    });

    this.eventBus.publish(new TestingChangedEvent('created', record.id));
    return record;
  }
}
