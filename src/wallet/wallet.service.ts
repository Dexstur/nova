import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWalletDto, GetWalletDto } from 'src/dto';
import { WalletRepository } from 'src/repository/repo/wallet.repo';
import { ResponseMessages } from 'src/utils';

@Injectable()
export class WalletService {
  constructor(private readonly walletRepo: WalletRepository) {}

  private readonly responses = new ResponseMessages('Wallet');

  async create(dto: CreateWalletDto) {
    const wallet = await this.walletRepo.create(dto);

    return {
      message: this.responses.create(),
      data: wallet,
    };
  }

  async getByAddress(dto: GetWalletDto) {
    const wallet = await this.walletRepo.findByAddress(dto.address);

    if (!wallet) {
      throw new NotFoundException(this.responses.notFound());
    }

    return {
      message: this.responses.fetch(),
      data: wallet,
    };
  }

  async list() {
    const wallets = await this.walletRepo.list();

    return {
      message: this.responses.list(),
      data: wallets,
    };
  }
}
