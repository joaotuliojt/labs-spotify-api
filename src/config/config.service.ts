import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  AppConfig,
  CorsConfig,
  EnvironmentVariables,
  FrontendConfig,
  JwtConfig,
  SpotifyConfig,
} from './config.interface';

@Injectable()
export class AppConfigService {
  constructor(private readonly _configService: ConfigService<EnvironmentVariables>) {}

  get app(): AppConfig {
    return this._configService.get<AppConfig>('app', {
      infer: true,
    })! as AppConfig;
  }

  get frontend(): FrontendConfig {
    return this._configService.get<FrontendConfig>('frontend', {
      infer: true,
    })! as FrontendConfig;
  }

  get spotify(): SpotifyConfig {
    return this._configService.get<SpotifyConfig>('spotify', {
      infer: true,
    })! as SpotifyConfig;
  }

  get jwt(): JwtConfig {
    return this._configService.get<JwtConfig>('jwt', {
      infer: true,
    })! as JwtConfig;
  }

  get cors(): CorsConfig {
    return this._configService.get<CorsConfig>('cors', {
      infer: true,
    })! as CorsConfig;
  }
}
