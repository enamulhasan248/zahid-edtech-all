import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { initSentry } from './common/observability';
import { loadEnv } from './config/env';
import { loadSecrets } from './config/secrets';
import { WorkerModule } from './worker.module';

async function main() {
  await loadSecrets();
  const env = loadEnv();
  initSentry(env, 'worker');
  const app = await NestFactory.createApplicationContext(WorkerModule.forRoot(env), { bufferLogs: true });
  app.useLogger(app.get(Logger));
  app.enableShutdownHooks();
}

void main();
