import { ApiProperty } from '@nestjs/swagger';
import { SBalanceLog } from '../entity';
import { PaginatedResponse } from './base';

export class BalanceLogListResponse extends PaginatedResponse<SBalanceLog> {
  @ApiProperty({ type: [SBalanceLog] })
  data: SBalanceLog[];
}
