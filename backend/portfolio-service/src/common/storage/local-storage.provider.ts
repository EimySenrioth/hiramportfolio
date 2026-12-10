import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { StorageProvider } from './storage.interface';

@Injectable()
export class LocalStorageProvider implements StorageProvider {
  private readonly publicBaseUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.publicBaseUrl = this.configService.get<string>(
      'PUBLIC_BASE_URL',
      'http://localhost:3001',
    );
  }

  async getDownloadUrl(_fileKey: string, fileName: string): Promise<string> {
    const encoded = encodeURIComponent(fileName);
    return `${this.publicBaseUrl}/api/v1/portfolio/cv/file/${encoded}`;
  }
}
