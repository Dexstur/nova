import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { TransactionFundService } from './service/fund.service';
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import {
  DebitTransactionDto,
  FundTransactionDto,
  GetWalletDto,
  TransactionHistoryDto,
} from 'src/dto';
import {
  BalanceLogListResponse,
  TransactionListResponse,
  TransactionResponse,
} from 'src/swagger';
import { TransactionDebitService } from './service/debit.service';
import { TransactionQueryService } from './service/query.service';
import { PaginationDto } from 'src/dto/base';

@ApiTags('Transaction')
@Controller('transaction')
export class TransactionController {
  constructor(
    private readonly fundService: TransactionFundService,
    private readonly debitService: TransactionDebitService,
    private readonly queryService: TransactionQueryService,
  ) {}

  @Post('fund')
  @ApiCreatedResponse({
    description: 'Fund a wallet with the specified amount',
    type: TransactionResponse,
  })
  async fund(@Body() dto: FundTransactionDto) {
    return await this.fundService.fund(dto);
  }

  @Post('transfer')
  @ApiCreatedResponse({
    description: 'Transfer funds between wallets',
    type: TransactionResponse,
  })
  async transfer(@Body() dto: DebitTransactionDto) {
    return await this.debitService.transfer(dto);
  }

  @Get('history/:address')
  @ApiOkResponse({
    description: 'Get transaction history for a wallet',
    type: TransactionListResponse,
  })
  async history(
    @Param() param: GetWalletDto,
    @Query() dto: TransactionHistoryDto,
  ) {
    return await this.queryService.history(param.address, dto);
  }

  @Get('logs/:address')
  @ApiOkResponse({
    description: 'Get transaction logs for a wallet',
    type: BalanceLogListResponse,
  })
  async logs(@Param() param: GetWalletDto, @Query() dto: PaginationDto) {
    return await this.queryService.logs(param.address, dto);
  }
}
