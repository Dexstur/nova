import { Injectable } from '@nestjs/common';
import { TransactionHistoryDto } from 'src/dto';
import { PaginationDto } from 'src/dto/base';
import { BalanceLogRepository } from 'src/repository/repo/balance.repo';
import { TransactionRepository } from 'src/repository/repo/transaction.repo';
import { ResponseMessages } from 'src/utils';

@Injectable()
export class TransactionQueryService {
  constructor(
    private readonly tnxRepo: TransactionRepository,
    private readonly balanceLogRepo: BalanceLogRepository,
  ) {}

  private readonly responses = new ResponseMessages('Transaction');

  async history(address: string, dto: TransactionHistoryDto) {
    const { page = 1, limit = 10 } = dto;
    const [data, total] = await Promise.all([
      this.tnxRepo.listByWalletAddress(address, dto),
      this.tnxRepo.count(address, dto),
    ]);

    return {
      message: this.responses.list(),
      data,
      page,
      limit,
      total,
    };
  }

  async logs(address: string, dto: PaginationDto) {
    const { page = 1, limit = 10 } = dto;

    const [data, total] = await Promise.all([
      this.balanceLogRepo.get(address, dto),
      this.balanceLogRepo.count(address),
    ]);

    return {
      message: 'Balance Logs',
      data,
      page,
      limit,
      total,
    };
  }
}
