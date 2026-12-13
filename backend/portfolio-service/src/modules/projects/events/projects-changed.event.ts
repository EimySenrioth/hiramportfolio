export class ProjectsChangedEvent {
  constructor(
    public readonly action: 'created' | 'updated' | 'deleted' | 'pdf_uploaded',
    public readonly projectId: string,
  ) {}
}
