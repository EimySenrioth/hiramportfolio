import { UpsertInicioDto } from '../dto/upsert-inicio.dto';

export class UpsertInicioCommand {
  constructor(public readonly data: UpsertInicioDto) {}
}
