export class GetProjectTechDetailQuery {
  constructor(
    public readonly projectIdOrSlug: string,
    public readonly techSlug: string,
  ) {}
}
