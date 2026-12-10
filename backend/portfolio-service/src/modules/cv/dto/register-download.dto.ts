import { IsOptional, IsString, MaxLength } from 'class-validator';

export class RegisterDownloadDto {
  @IsOptional()
  @IsString()
  @MaxLength(64)
  source?: string;
}
