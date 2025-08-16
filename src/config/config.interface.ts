export interface AppConfig {
  nodeEnv: string;
  port: number;
}

export interface FrontendConfig {
  frontendUrl: string;
}

export interface SpotifyConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
}

export interface JwtConfig {
  secret: string;
  expiresIn: string;
  refreshSecret: string;
  refreshExpiresIn: string;
}
export interface CorsConfig {
  allowedOrigins: string[];
}

export interface EnvironmentVariables {
  app: AppConfig;
  frontend: FrontendConfig;
  spotify: SpotifyConfig;
  jwt: JwtConfig;
}
