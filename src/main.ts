import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { error } from 'console';
import { ApiResponseDto } from './common/dto/api-response-dto';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,

      exceptionFactory: (errors) => {
        const firstError = errors[0];
        const firstConstraint = firstError.constraints ? Object.values(firstError.constraints)[0] : 'Error de validacion';

        return new BadRequestException(
            ApiResponseDto.error(firstConstraint),
          );
        },
    }),
  );

  app.enableCors({
    origin: 'http://localhost:4200',
  });
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();


