import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from 'generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { config } from 'dotenv';

config();
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL,
});

@Injectable()
export class DatabaseService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({ adapter });
  }

  private readonly logger = new Logger(DatabaseService.name);

  async onModuleInit() {
    await this.$connect();

    this.logger.log('Database connected');
  }

  async onModuleDestroy() {
    await this.$disconnect();

    this.logger.log('Database disconnected');
  }
}
