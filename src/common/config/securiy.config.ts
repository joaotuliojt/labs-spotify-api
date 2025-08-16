import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

export class SecurityConfig {
  static getCorsConfig(): CorsOptions {
    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') ?? [
      'http://localhost:3000',
      'http://localhost:3001',
    ];

    return {
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) return callback(null, true);
        if (process.env.NODE_ENV === 'development') return callback(null, true);
        callback(new Error('Not allowed by CORS'));
      },
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: [
        'Origin',
        'X-Requested-With',
        'Content-Type',
        'Accept',
        'Authorization',
        'X-Correlation-ID',
      ],
      credentials: true,
      maxAge: 60 * 60 * 24,
      preflightContinue: false,
      optionsSuccessStatus: 204,
    };
  }
}
