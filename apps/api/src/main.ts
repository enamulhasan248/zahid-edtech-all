import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { configureApp, openApiDocument } from './bootstrap';
import { loadEnv } from './config/env';

async function main() {
  const env = loadEnv();
  const app = await NestFactory.create(AppModule.forRoot(env), { rawBody: true });
  configureApp(app, env);
  if (env.API_DOCS) SwaggerModule.setup('api/docs', app, openApiDocument(app)); // internal only (Arch §12)
  await app.listen(env.PORT);
}

void main();
