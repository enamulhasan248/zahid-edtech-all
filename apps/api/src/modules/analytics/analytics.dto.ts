import { IsOptional, IsString, IsUUID, Matches, MaxLength } from 'class-validator';

export class TouchDto {
  @IsUUID() anonId: string;
  @IsOptional() @IsString() @MaxLength(100) utmSource?: string;
  @IsOptional() @IsString() @MaxLength(100) utmMedium?: string;
  @IsOptional() @IsString() @MaxLength(150) utmCampaign?: string;
  @IsOptional() @IsString() @MaxLength(150) utmContent?: string;
  @IsOptional() @IsString() @MaxLength(150) utmTerm?: string;
  @IsOptional() @IsString() @MaxLength(255) fbclid?: string;
  @IsOptional() @IsString() @MaxLength(255) gclid?: string;
  @IsOptional() @IsString() @MaxLength(255) ttclid?: string;
  @IsOptional() @IsString() @MaxLength(1000) referrer?: string;
  @IsString() @MaxLength(1000) @Matches(/^\//) landingPath: string;
}
