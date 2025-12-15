import { Module } from '@nestjs/common';
import { DatabaseService } from 'src/infrastructure/service/prisma.service';
import { WalletRepository } from './repo/wallet.repo';
import { TransactionRepository } from './repo/transaction.repo';
import { BalanceLogRepository } from './repo/balance.repo';

@Module({
  providers: [
    DatabaseService,
    WalletRepository,
    TransactionRepository,
    BalanceLogRepository,
  ],
  exports: [WalletRepository, TransactionRepository, BalanceLogRepository],
})
export class RepositoryModule {}
