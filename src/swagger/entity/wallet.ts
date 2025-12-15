import { ApiProperty } from '@nestjs/swagger';
import { Currency } from 'src/types';

export class SWallet {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: '1100001001' })
  address: string;

  @ApiProperty({ example: 100 })
  balance: number;

  @ApiProperty({ example: Currency.USD, enum: Currency, enumName: 'Currency' })
  currency: Currency;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  updatedAt: Date;
}
