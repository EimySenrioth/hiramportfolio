import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { InicioProfile } from '@prisma/client';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { InicioUpdatedEvent } from '../events/inicio-updated.event';
import { UpsertInicioCommand } from './upsert-inicio.command';

@CommandHandler(UpsertInicioCommand)
export class UpsertInicioHandler
  implements ICommandHandler<UpsertInicioCommand>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpsertInicioCommand): Promise<InicioProfile> {
    const { data } = command;

    const profile = await this.prisma.inicioProfile.upsert({
      where: { id: 1 },
      update: {
        fullName: data.fullName,
        professionalProfile: data.professionalProfile,
        age: data.age ?? null,
        country: data.country,
        email: data.email,
        phone: data.phone ?? null,
        cvSummary: data.cvSummary,
      },
      create: {
        id: 1,
        fullName: data.fullName,
        professionalProfile: data.professionalProfile,
        age: data.age ?? null,
        country: data.country,
        email: data.email,
        phone: data.phone ?? null,
        cvSummary: data.cvSummary,
      },
    });

    this.eventBus.publish(new InicioUpdatedEvent(profile));
    return profile;
  }
}
