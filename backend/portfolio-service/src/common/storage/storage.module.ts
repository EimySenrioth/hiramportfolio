import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LocalStorageProvider } from './local-storage.provider';
import { R2StorageProvider } from './r2-storage.provider';
import { R2StorageService } from './r2-storage.service';
import { STORAGE_PROVIDER } from './storage.interface';

@Global()
@Module({
  providers: [
    LocalStorageProvider,
    R2StorageProvider,
    R2StorageService,
    {
      provide: STORAGE_PROVIDER,
      inject: [ConfigService, LocalStorageProvider, R2StorageProvider],
      useFactory: (
        configService: ConfigService,
        localProvider: LocalStorageProvider,
        r2Provider: R2StorageProvider,
      ) => {
        const driver = configService.get<string>('STORAGE_DRIVER', 'local');
        return driver === 'r2' ? r2Provider : localProvider;
      },
    },
  ],
  exports: [STORAGE_PROVIDER, R2StorageService],
})
export class StorageModule {}
