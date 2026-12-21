export class UploadProjectPdfCommand {
  constructor(
    public readonly idOrSlug: string,
    public readonly file: Express.Multer.File,
  ) {}
}
