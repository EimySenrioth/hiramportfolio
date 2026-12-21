import { IsOptional, IsString, MaxLength } from 'class-validator';

export class RegisterCvDownloadDto {
  @IsOptional()
  @IsString()
  @MaxLength(64)
  source?: string;
}
