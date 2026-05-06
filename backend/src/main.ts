import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

/**
 * Bootstrap the NestJS application
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get('API_PORT') || 3000;
  const frontendUrl = configService.get('FRONTEND_URL');

  // Enable CORS for frontend communication
  app.enableCors({
    origin: frontendUrl,
    credentials: true,
  });

  // Add global prefix for API routes (optional)
  app.setGlobalPrefix('api');

  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`✅ CORS enabled for: ${frontendUrl}`);
}

bootstrap();