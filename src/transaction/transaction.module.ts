import { Module } from '@nestjs/common';
import { TransactionController } from './transaction.controller';
import { RepositoryModule } from 'src/repository/repository.module';
import { TransactionFundService } from './service/fund.service';
import { TransactionDebitService } from './service/debit.service';
import { TransactionQueryService } from './service/query.service';

@Module({
  imports: [RepositoryModule],
  controllers: [TransactionController],
  providers: [
    TransactionFundService,
    TransactionDebitService,
    TransactionQueryService,
  ],
})
export class TransactionModule {}
