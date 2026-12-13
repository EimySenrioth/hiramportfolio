import { IsOptional, IsString } from 'class-validator';

export class QueryProjectsDto {
  @IsOptional()
  @IsString()
  technology?: string;

  @IsOptional()
  @IsString()
  category?: string;
}
