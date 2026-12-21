export class UploadCvPdfCommand {
  constructor(public readonly file: Express.Multer.File) {}
}
