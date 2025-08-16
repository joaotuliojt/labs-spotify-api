import Joi from 'joi';

export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test', 'staging')
    .default('development'),
  PORT: Joi.number().default(3001),
  FRONTEND_URL: Joi.string().uri().required(),
  SPOTIFY_CLIENT_ID: Joi.string().required().messages({
    'any.required':
      'SPOTIFY_CLIENT_ID is required. Get it from https://developer.spotify.com/dashboard',
  }),
  SPOTIFY_CLIENT_SECRET: Joi.string().required().messages({
    'any.required':
      'SPOTIFY_CLIENT_SECRET is required. Get it from https://developer.spotify.com/dashboard',
  }),
  SPOTIFY_REDIRECT_URI: Joi.string().uri().required(),
  JWT_SECRET: Joi.string().min(32).required().messages({
    'string.min':
      'JWT_SECRET must be at least 32 characters long. Generate with: openssl rand -hex 32',
    'any.required': 'JWT_SECRET is required. Generate with: openssl rand -hex 32',
  }),
  JWT_EXPIRES_IN: Joi.string().default('7d'),
  JWT_REFRESH_SECRET: Joi.string().min(32).required().messages({
    'string.min': 'JWT_REFRESH_SECRET must be at least 32 characters long',
    'any.required': 'JWT_REFRESH_SECRET is required',
  }),
  JWT_REFRESH_EXPIRES_IN: Joi.string().default('30d'),
  ALLOWED_ORIGINS: Joi.string().default('http://localhost:3000,http://localhost:3001'),
});
