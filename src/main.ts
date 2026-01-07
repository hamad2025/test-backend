import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

async function bootstrap() {
  
  const app = await NestFactory.create(AppModule);
  const allowedOrigins = [
    'http://localhost:3001'
  ]
const corsConfig: CorsOptions = {
    origin: allowedOrigins, // Specify the allowed origin (replace with your frontend URL)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  };
  app.useGlobalPipes(new ValidationPipe());

  app.enableCors()
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
