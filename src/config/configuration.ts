import type { EnvironmentVariables } from './config.interface';

export default function environment(): EnvironmentVariables {
  const config = {
    app: {
      nodeEnv: process.env.NODE_ENV ?? 'development',
      port: parseInt(process.env.PORT ?? '3001', 10),
    },
    frontend: {
      frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    },
    spotify: {
      clientId: process.env.SPOTIFY_CLIENT_ID ?? '',
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET ?? '',
      redirectUri: process.env.SPOTIFY_REDIRECT_URI ?? '',
    },
    jwt: {
      secret: process.env.JWT_SECRET ?? '',
      expiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
      refreshSecret: process.env.JWT_REFRESH_SECRET ?? '',
      refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '30d',
    },
    cors: {
      allowedOrigins: process.env.ALLOWED_ORIGINS?.split(',') ?? [
        'http://localhost:3000',
        'http://localhost:3001',
      ],
    },
  };

  return config;
}
