import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import {
  Transaction,
  TransactionStatus,
  TransactionType,
} from 'generated/prisma/client';
import { DebitTransactionDto } from 'src/dto';
import { TransactionRepository } from 'src/repository/repo/transaction.repo';
import { WalletRepository } from 'src/repository/repo/wallet.repo';
import { ResponseMessages } from 'src/utils';

@Injectable()
export class TransactionDebitService {
  constructor(
    private readonly tnxRepo: TransactionRepository,
    private readonly walletRepo: WalletRepository,
  ) {}

  private readonly response = new ResponseMessages('Transaction', 'Transfer');

  private readonly chargeAmount = 3 * 100; // in cents

  private map: { [key: string]: any } = {};

  async transfer(dto: DebitTransactionDto) {
    const { walletAddress, beneficiaryAddress, ...rest } = dto;

    await this.validateWallet(walletAddress);
    await this.validateWallet(beneficiaryAddress);

    const debitTnx = await this.tnxRepo.create({
      walletAddress,
      type: TransactionType.DEBIT,
      beneficiaryAddress,
      ...rest,
    });

    if (this.map[walletAddress]) {
      await this.tnxRepo.fail(debitTnx.reference);
      throw new UnprocessableEntityException(
        'Transaction is already being processed',
      );
    }

    this.map[walletAddress] = debitTnx;

    const tnx = await this.tnxRepo.getById(debitTnx.id);

    const data = await this.debit(tnx);

    if (data.status === TransactionStatus.FAILED) {
      delete this.map[walletAddress];
      throw new UnprocessableEntityException(this.response.fail());
    }

    await Promise.all([this.credit(tnx), this.charge(walletAddress)]);

    delete this.map[walletAddress];

    return {
      message: this.response.success(),
      data,
    };
  }

  async debit(tnx: Transaction) {
    if (
      this.map[tnx.walletAddress] &&
      this.map[tnx.walletAddress].id !== tnx.id
    ) {
      throw new UnprocessableEntityException(
        'Transaction is already being processed',
      );
    }
    const data = await this.tnxRepo.debit(tnx, BigInt(this.chargeAmount));

    return data;
  }

  async credit(tnx: Transaction) {
    const { amount } = tnx;

    const data = await this.tnxRepo.create({
      walletAddress: tnx.beneficiaryAddress,
      type: TransactionType.CREDIT,
      amount: Number(amount) / 100,
      senderAddress: tnx.walletAddress,
    });

    return data;
  }

  async charge(walletAddress: string) {
    const chargeTnx = await this.tnxRepo.create({
      walletAddress,
      type: TransactionType.FEE,
      amount: this.chargeAmount / 100,
    });

    const tnx = await this.tnxRepo.getById(chargeTnx.id);

    const data = await this.tnxRepo.debit(tnx, BigInt(0));

    return data;
  }

  private async validateWallet(address: string) {
    const wallet = await this.walletRepo.findByAddress(address);

    if (!wallet) {
      throw new UnprocessableEntityException('Invalid wallet address');
    }
  }
}
