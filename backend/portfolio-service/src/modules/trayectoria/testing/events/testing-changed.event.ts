export class TestingChangedEvent {
  constructor(
    public readonly action: 'created' | 'updated' | 'deleted',
    public readonly testingId: string,
  ) {}
}
