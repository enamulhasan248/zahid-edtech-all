import { Transform } from 'class-transformer';
import { IsBoolean, IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { PageQuery } from '../../common/pagination';

const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));

export class UpdateMeDto {
  @IsOptional() @trim() @IsString() @IsNotEmpty() @MaxLength(150) fullName?: string;
  @IsOptional() @IsIn(['en', 'bn']) preferredLocale?: 'en' | 'bn';
  @IsOptional() @IsString() @MaxLength(5000) bio?: string;
  /** Changing it clears verification and sends a new link (V-05). */
  @IsOptional() @trim() @IsEmail() @MaxLength(254) email?: string;
}

export class CreateTeacherDto {
  @trim() @IsEmail() @MaxLength(254) email: string;
  @trim() @IsString() @IsNotEmpty() @MaxLength(150) fullName: string;
  @IsIn(['en', 'bn']) preferredLocale: 'en' | 'bn';
  @IsOptional() @IsString() @MaxLength(5000) bio?: string;
  @IsBoolean() sendWelcome: boolean;
}

export class ReasonDto {
  @trim() @IsString() @IsNotEmpty() @MaxLength(500) reason: string;
}

export class ResetPasswordDto {
  @IsIn(['email', 'temp']) mode: 'email' | 'temp';
}

export class UserListQuery extends PageQuery {
  @IsOptional() @IsIn(['STUDENT', 'TEACHER', 'PLATFORM_ADMIN']) role?: 'STUDENT' | 'TEACHER' | 'PLATFORM_ADMIN';
  @IsOptional() @IsIn(['ACTIVE', 'SUSPENDED', 'DEACTIVATED']) status?: 'ACTIVE' | 'SUSPENDED' | 'DEACTIVATED';
  @IsOptional() @IsString() @MaxLength(100) q?: string;
}
