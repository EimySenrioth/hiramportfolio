export class GetProjectsQuery {
  constructor(
    public readonly technology?: string,
    public readonly category?: string,
  ) {}
}
