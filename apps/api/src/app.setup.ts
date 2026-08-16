import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ApiExceptionFilter } from './common/filters/api-exception.filter';

export function configureApp(app: INestApplication) {
  const config = app.get(ConfigService);
  const apiPrefix = config.get<string>('API_PREFIX') ?? 'api/v1';
  const webOrigin = config.get<string>('WEB_ORIGIN') ?? 'http://localhost:5173';

  app.setGlobalPrefix(apiPrefix);
  app.enableCors({
    origin: webOrigin,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      transform: true,
      whitelist: true,
    }),
  );
  app.useGlobalFilters(new ApiExceptionFilter());

  const swaggerDocument = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle('Task Manager API')
      .setDescription('Learning-focused REST API for the Task Manager application.')
      .setVersion('1.0')
      .build(),
  );
  SwaggerModule.setup(`${apiPrefix}/docs`, app, swaggerDocument);
}
