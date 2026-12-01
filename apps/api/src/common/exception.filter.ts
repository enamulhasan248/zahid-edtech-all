import { Catch, Logger, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import type { Request, Response } from 'express';
import { toErrorResponse } from './errors';

/** Pipeline step 8: one JSON shape `{ code, message, details, requestId }` for every error. */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly log = new Logger('Errors');

  catch(e: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    const { status, body, unexpected } = toErrorResponse(e);
    // Unexpected errors are logged with the stack (Sentry hook: BE-6.1); never request bodies (may hold secrets).
    if (unexpected) this.log.error(`${req.method} ${req.path} ${body.code} [${req.requestId}]`, (e as Error)?.stack);
    res.status(status).json({ ...body, requestId: req.requestId });
  }
}
