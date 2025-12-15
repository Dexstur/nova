import { ApiProperty } from '@nestjs/swagger';
import { STransaction } from '../entity';
import { PaginatedResponse, StandardResponse } from './base';

export class TransactionResponse extends StandardResponse<STransaction> {
  @ApiProperty({ type: STransaction })
  data: STransaction;
}

export class TransactionListResponse extends PaginatedResponse<STransaction> {
  @ApiProperty({ type: [STransaction] })
  data: STransaction[];
}
