export const STORAGE_PROVIDER = 'STORAGE_PROVIDER';

export interface StorageProvider {
  getDownloadUrl(fileKey: string, fileName: string): Promise<string>;
}
