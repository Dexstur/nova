import { Injectable } from '@nestjs/common';
import { Wallet } from 'generated/prisma/client';
import { CreateWalletDto } from 'src/dto';
import { DatabaseService } from 'src/infrastructure/service/prisma.service';

@Injectable()
export class WalletRepository {
  constructor(private readonly db: DatabaseService) {}
  async create(dto: CreateWalletDto) {
    const address = await this.generateAddress();

    const wallet = await this.db.wallet.create({
      data: {
        address,
        ...dto,
      },
    });

    return this.pipe(wallet);
  }

  async findByAddress(address: string) {
    const wallet = await this.db.wallet.findUnique({
      where: {
        address,
      },
    });

    if (!wallet) {
      return null;
    }

    return this.pipe(wallet);
  }

  async findById(id: number) {
    const wallet = await this.db.wallet.findUnique({
      where: {
        id,
      },
    });

    return this.pipe(wallet);
  }

  async list() {
    const wallets = await this.db.wallet.findMany();

    return wallets.map((wallet) => this.pipe(wallet));
  }

  private pipe(wallet: Wallet) {
    const { balance } = wallet;
    return {
      ...wallet,
      balance: this.convertBalance(balance),
    };
  }

  private readonly baseAddress = 1100001000;

  private async generateAddress() {
    const latestWallet = await this.db.wallet.findFirst({
      orderBy: {
        id: 'desc',
      },
    });

    if (!latestWallet) {
      return this.baseAddress.toString();
    }

    const lastAddress = parseInt(latestWallet.address, 10);
    return (lastAddress + 1).toString();
  }

  convertBalance(balance: bigint) {
    return Number(balance) / 100;
  }
}
