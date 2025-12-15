import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'dotenv';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';

config();

const logger = new Logger(AppModule.name);

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('Novacrust Basic Wallet API')
    .setDescription('Novacrust Wallet Services and Functions')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/swagger', app, document);
  await app.listen(Number(process.env.PORT) || 3100);
  logger.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
