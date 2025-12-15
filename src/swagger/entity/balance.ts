import { ApiProperty } from '@nestjs/swagger';

export class SBalanceLog {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: '1100001001' })
  walletAddress: string;

  @ApiProperty({ example: 'clxxx123456789' })
  tnx_ref: string;

  @ApiProperty({ example: 100.5, description: 'Balance before transaction' })
  before: number;

  @ApiProperty({ example: 200.75, description: 'Balance after transaction' })
  after: number;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  timestamp: Date;
}
