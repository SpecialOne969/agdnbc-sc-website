import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.enableCors({
    origin: (origin, callback) => {
      const allowed = [
        'http://localhost:5173',
        'http://localhost:4173',
        'https://satellite-agdnbc.com',
        'https://www.satellite-agdnbc.com',
        ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : []),
      ];
      if (!origin || allowed.includes(origin) || /\.vercel\.app$/.test(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = Number(process.env.PORT) || 3000;
  // Bind to 0.0.0.0 so platforms like Render can detect the open port.
  await app.listen(port, '0.0.0.0');
  console.log(`AGDNBC API running on port ${port} (/api)`);
}
bootstrap();

