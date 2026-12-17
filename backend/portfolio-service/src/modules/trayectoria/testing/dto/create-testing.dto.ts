import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateTestingDto {
  @IsOptional()
  @IsString()
  slug?: string;

  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  date!: string;

  @IsString()
  @IsNotEmpty()
  testType!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsArray()
  @IsString({ each: true })
  technologies!: string[];

  @IsArray()
  @IsString({ each: true })
  strategies!: string[];

  @IsOptional()
  @IsString()
  actionUrl?: string | null;

  @IsOptional()
  @IsBoolean()
  isPrivate?: boolean;

  @IsString()
  @IsNotEmpty()
  iconKey!: string;

  @IsOptional()
  @IsString()
  rarity?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
