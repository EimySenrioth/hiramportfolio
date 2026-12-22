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
      const accountId = this.config.get<string>('R2_ACCOUNT_ID', '').trim();
      const endpoint =
        this.config.get<string>('R2_ENDPOINT', '').trim() ||
        (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');
      if (!endpoint) {
        throw new Error(
          'Configuración R2 incompleta: define R2_ENDPOINT o R2_ACCOUNT_ID.',
        );
      }

      this.s3Client = new S3Client({
        region: 'auto', // En Cloudflare R2 siempre se usa 'auto'
        endpoint,
        credentials: {
          accessKeyId: this.config.getOrThrow<string>('R2_ACCESS_KEY_ID').trim(),
          secretAccessKey: this.config
            .getOrThrow<string>('R2_SECRET_ACCESS_KEY')
            .trim(),
        },
      });
    }
    return this.s3Client;
  }

  async uploadPdf(
    file: Express.Multer.File,
    folder = 'pdfs',
  ): Promise<UploadedPdfResult> {
    const bucket = this.config.getOrThrow<string>('R2_BUCKET_NAME').trim();
    const publicUrl = this.config
      .getOrThrow<string>('R2_PUBLIC_URL')
      .trim()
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
