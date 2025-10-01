// generated-with-ai
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const timestamp = new Date().toISOString();
    const path = request.url;
    const method = request.method;

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const res = exception.getResponse() as any;
      const message = Array.isArray(res?.message) ? res.message.join(', ') : res?.message || exception.message;
      const code = typeof res?.error === 'string' ? res.error : undefined;
      const details = res && typeof res === 'object' ? res.details : undefined;
      return response.status(status).json({ timestamp, path, method, status, code, message, details });
    }

    const status = HttpStatus.INTERNAL_SERVER_ERROR;
    const message = 'Internal server error';
    return response.status(status).json({ timestamp, path, method, status, message });
  }
}


