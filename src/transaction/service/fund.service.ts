import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { TransactionType } from 'generated/prisma/enums';
import { FundTransactionDto } from 'src/dto';
import { TransactionRepository } from 'src/repository/repo/transaction.repo';
import { WalletRepository } from 'src/repository/repo/wallet.repo';
import { ResponseMessages } from 'src/utils';

@Injectable()
export class TransactionFundService {
  constructor(
    private readonly tnxRepo: TransactionRepository,
    private readonly walletRepo: WalletRepository,
  ) {}

  private readonly responses = new ResponseMessages('Transaction', 'Funding');

  async fund(dto: FundTransactionDto) {
    const { address, ...rest } = dto;

    await this.validateWallet(address);

    const tnx = await this.tnxRepo.create({
      walletAddress: address,
      type: TransactionType.CREDIT,
      ...rest,
    });

    return {
      message: this.responses.success(),
      data: tnx,
    };
  }

  private async validateWallet(address: string) {
    const wallet = await this.walletRepo.findByAddress(address);

    if (!wallet) {
      throw new UnprocessableEntityException('Invalid wallet address');
    }
  }
}
