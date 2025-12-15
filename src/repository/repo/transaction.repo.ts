import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { TransactionStatus, TransactionType } from 'generated/prisma/enums';
import { DatabaseService } from 'src/infrastructure/service/prisma.service';
import { CreateTransactionPayload } from '../payload';
import { Transaction } from 'generated/prisma/client';
import { TransactionHistoryDto } from 'src/dto';

@Injectable()
export class TransactionRepository {
  constructor(private readonly db: DatabaseService) {}

  async create(payload: CreateTransactionPayload) {
    const isCredit = payload.type == TransactionType.CREDIT;

    const tx = await this.db.$transaction(async (prisma) => {
      const wallet = await prisma.wallet.findUnique({
        where: {
          address: payload.walletAddress,
        },
      });

      const existing = payload.reference
        ? await prisma.transaction.findUnique({
            where: {
              reference: payload.reference,
            },
          })
        : null;

      if (existing) {
        throw new UnprocessableEntityException(
          'Transaction with this reference already exists',
        );
      }

      const amount = BigInt(payload.amount * 100);

      const tnx = await prisma.transaction.create({
        data: isCredit
          ? {
              ...payload,
              status: TransactionStatus.SUCCESS,
              amount,
            }
          : {
              ...payload,
              amount,
            },
      });

      if (isCredit) {
        const updatedWallet = await prisma.wallet.update({
          where: {
            address: wallet.address,
          },
          data: {
            balance: {
              increment: amount,
            },
          },
        });

        await prisma.walletLog.create({
          data: {
            walletAddress: wallet.address,
            tnx_ref: tnx.reference,
            before: wallet.balance,
            after: updatedWallet.balance,
          },
        });
      }

      return await prisma.transaction.findUnique({
        where: {
          reference: tnx.reference,
        },
      });
    });

    return this.pipe(tx);
  }

  async getById(id: number) {
    return await this.db.transaction.findUnique({
      where: {
        id,
      },
    });
  }

  async getByReference(reference: string) {
    const tnx = await this.db.transaction.findUnique({
      where: {
        reference,
      },
    });

    if (!tnx) {
      return null;
    }

    return this.pipe(tnx);
  }

  async listByWalletAddress(walletAddress: string, dto: TransactionHistoryDto) {
    const { page = 1, limit = 10 } = dto;

    const where = this.query(walletAddress, dto);

    const transactions = await this.db.transaction.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return transactions.map((tnx) => this.pipe(tnx));
  }

  async count(walletAddress: string, dto: TransactionHistoryDto) {
    const where = this.query(walletAddress, dto);

    return (await this.db.transaction.count({ where })) ?? 0;
  }

  async debit(tx: Transaction, chargeAmount: bigint) {
    if (tx.type === TransactionType.CREDIT) {
      throw new Error('Transaction is not a debit transaction');
    }

    const wallet = await this.db.wallet.findUnique({
      where: {
        address: tx.walletAddress,
      },
    });

    const amount = BigInt(Number(tx.amount));

    if (wallet.balance < amount + chargeAmount) {
      const fail = await this.db.transaction.update({
        where: {
          reference: tx.reference,
        },
        data: {
          status: TransactionStatus.FAILED,
        },
      });

      return this.pipe(fail);
    }

    const tnx = await this.db.$transaction(async (prisma) => {
      const updatedWallet = await prisma.wallet.update({
        where: {
          address: wallet.address,
        },
        data: {
          balance: {
            decrement: amount,
          },
        },
      });

      await Promise.all([
        prisma.walletLog.create({
          data: {
            walletAddress: wallet.address,
            tnx_ref: tx.reference,
            before: wallet.balance,
            after: updatedWallet.balance,
          },
        }),
        prisma.transaction.update({
          where: {
            reference: tx.reference,
          },
          data: {
            status: TransactionStatus.SUCCESS,
          },
        }),
      ]);

      return await prisma.transaction.findUnique({
        where: {
          reference: tx.reference,
        },
      });
    });

    return this.pipe(tnx);
  }

  async fail(reference: string) {
    const tnx = await this.db.transaction.update({
      where: {
        reference,
      },
      data: {
        status: TransactionStatus.FAILED,
      },
    });

    return this.pipe(tnx);
  }

  pipe(tnx: Transaction) {
    const { amount } = tnx;

    return {
      ...tnx,
      amount: this.convertAmount(amount),
    };
  }

  private query(walletAddress: string, dto: TransactionHistoryDto) {
    const { search, status, type } = dto;

    const where: any = {
      walletAddress,
      ...(status && { status }),
      ...(type && { type }),
    };

    if (search) {
      where.OR = [
        { reference: { contains: search } },
        { walletAddress: { contains: search } },
        { beneficiaryAddress: { contains: search } },
        { senderAddress: { contains: search } },
      ];
    }

    return where;
  }

  private convertAmount(amount: number | bigint) {
    return Number(amount) / 100;
  }
}
