import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SanitizationPipe } from './common/pipes/sanitization.pipe';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SecurityConfig } from './common/config/securiy.config';

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  try {
    const app = await NestFactory.create(AppModule, {
      logger:
        process.env.NODE_ENV === 'development'
          ? ['log', 'debug', 'error', 'verbose', 'warn']
          : ['error', 'warn'],
    });

    const configService = app.get(ConfigService);
    const port = configService.get('app.port');

    app.enableCors(SecurityConfig.getCorsConfig());

    app.getHttpAdapter().getInstance().disable('x-powered-by');

    app.useGlobalPipes(new SanitizationPipe());

    app.setGlobalPrefix('api/v1');

    app.enableShutdownHooks();
    await app.listen(port);

    logger.log(`Application is running on: http://localhost:${port}`);
    logger.log(`📊 Environment: ${configService.get('NODE_ENV')}`);
  } catch (error) {
    logger.error('Error starting application:', error);
    process.exit(1);
  }
}

void bootstrap();
