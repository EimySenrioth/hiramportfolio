import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { StorageProvider } from './storage.interface';

@Injectable()
export class R2StorageProvider implements StorageProvider {
  private readonly client: S3Client;
  private readonly bucket: string;

  constructor(private readonly configService: ConfigService) {
    const accountId = this.configService.get<string>('R2_ACCOUNT_ID', '').trim();
    const endpoint =
      this.configService.get<string>('R2_ENDPOINT', '').trim() ||
      (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');
    const accessKeyId = this.configService
      .get<string>('R2_ACCESS_KEY_ID', '')
      .trim();
    const secretAccessKey = this.configService
      .get<string>('R2_SECRET_ACCESS_KEY', '')
      .trim();
    this.bucket = this.configService.get<string>('R2_BUCKET_NAME', '').trim();

    this.client = new S3Client({
      region: 'auto',
      endpoint: endpoint || undefined,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }

  async getDownloadUrl(fileKey: string, fileName: string): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: fileKey,
      ResponseContentDisposition: `attachment; filename="${fileName}"`,
      ResponseContentType: 'application/pdf',
    });

    return getSignedUrl(this.client, command, { expiresIn: 300 });
  }
}
