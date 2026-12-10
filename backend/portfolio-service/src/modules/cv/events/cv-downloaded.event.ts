export class CvDownloadedEvent {
  constructor(
    public readonly downloadId: string,
    public readonly cvId: string,
    public readonly version: string,
    public readonly source: string,
    public readonly downloadedAt: Date,
  ) {}
}
