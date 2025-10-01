// generated-with-ai
import { LoggerOptions } from 'pino';

export const pinoHttpOptions: LoggerOptions = {
  transport: process.env.NODE_ENV !== 'production' ? { target: 'pino-pretty' } : undefined,
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
};


