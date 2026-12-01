import { ParseUUIDPipe } from '@nestjs/common';
import { AppError } from './errors';

/** `@Param('id', IdPipe)`: a malformed id is just a missing resource (404). */
export const IdPipe = new ParseUUIDPipe({ exceptionFactory: () => new AppError('NOT_FOUND') });
