import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { WalletResponse, WalletListResponse } from 'src/swagger';
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { CreateWalletDto, GetWalletDto } from 'src/dto';

@ApiTags('Wallet')
@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Post()
  @ApiCreatedResponse({
    type: WalletResponse,
    description: 'Create a wallet with given currency',
  })
  async create(@Body() dto: CreateWalletDto) {
    return await this.walletService.create(dto);
  }

  @Get()
  @ApiOkResponse({ type: WalletListResponse })
  async list() {
    return await this.walletService.list();
  }

  @Get(':address')
  @ApiOkResponse({ type: WalletResponse })
  async getByAddress(@Param() dto: GetWalletDto) {
    return await this.walletService.getByAddress(dto);
  }
}
