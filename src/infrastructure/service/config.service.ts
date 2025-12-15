import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ConstantsService {
  constructor(private configService: ConfigService) {}

  public readonly DATABASE_URL = this.configService.get<string>('DATABASE_URL');
}
