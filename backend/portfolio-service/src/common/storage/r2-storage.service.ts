import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface UploadedPdfResult {
  key: string;
  url: string;
  fileName: string;
  fileSize: number;
}

@Injectable()
export class R2StorageService {
  private s3Client: S3Client | null = null;

  constructor(private readonly config: ConfigService) {}

  private getClient(): S3Client {
    if (!this.s3Client) {
      this.s3Client = new S3Client({
        region: 'auto', // En Cloudflare R2 siempre se usa 'auto'
        endpoint: this.config.getOrThrow<string>('R2_ENDPOINT'),
        credentials: {
          accessKeyId: this.config.getOrThrow<string>('R2_ACCESS_KEY_ID'),
          secretAccessKey: this.config.getOrThrow<string>(
            'R2_SECRET_ACCESS_KEY',
          ),
        },
      });
    }
    return this.s3Client;
  }

  async uploadPdf(
    file: Express.Multer.File,
    folder = 'pdfs',
  ): Promise<UploadedPdfResult> {
    const bucket = this.config.getOrThrow<string>('R2_BUCKET_NAME');
    const publicUrl = this.config
      .getOrThrow<string>('R2_PUBLIC_URL')
      .replace(/\/+$/, '');

    const cleanName = file.originalname.replace(/\s+/g, '-').toLowerCase();
    const key = `${folder}/${Date.now()}-${cleanName}`;

    await this.getClient().send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: file.buffer,
        ContentType: 'application/pdf',
      }),
    );

    return {
      key,
      url: `${publicUrl}/${key}`,
      fileName: file.originalname,
      fileSize: file.size,
    };
  }
}
