import { InicioProfile } from '@prisma/client';

export class InicioUpdatedEvent {
  constructor(public readonly profile: InicioProfile) {}
}
