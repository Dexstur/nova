import { Injectable } from '@nestjs/common';
import { WalletLog } from 'generated/prisma/client';
import { PaginationDto } from 'src/dto/base';
import { DatabaseService } from 'src/infrastructure/service/prisma.service';

@Injectable()
export class BalanceLogRepository {
  constructor(private readonly db: DatabaseService) {}

  async get(walletAddress: string, dto: PaginationDto) {
    const { page = 1, limit = 10 } = dto;

    const logs = await this.db.walletLog.findMany({
      where: {
        walletAddress,
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        timestamp: 'asc',
      },
    });

    return logs.map((log) => this.pipe(log));
  }

  async count(address: string) {
    return await this.db.walletLog.count({
      where: {
        walletAddress: address,
      },
    });
  }

  pipe(log: WalletLog) {
    const { before, after, ...rest } = log;

    return {
      ...rest,
      before: Number(before) / 100,
      after: Number(after) / 100,
    };
  }
}
