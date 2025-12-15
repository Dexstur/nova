import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TransactionStatus, TransactionType } from 'generated/prisma/enums';

export class STransaction {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 100.5, description: 'Transaction amount' })
  amount: number;

  @ApiProperty({ example: 'clxxx123456789' })
  reference: string;

  @ApiProperty({ example: '1100001001' })
  walletAddress: string;

  @ApiProperty({
    example: TransactionType.CREDIT,
    enum: TransactionType,
    enumName: 'TransactionType',
  })
  type: TransactionType;

  @ApiProperty({
    example: TransactionStatus.SUCCESS,
    enum: TransactionStatus,
    enumName: 'TransactionStatus',
  })
  status: TransactionStatus;

  @ApiPropertyOptional({ example: '1100001002', nullable: true })
  beneficiaryAddress?: string | null;

  @ApiPropertyOptional({ example: '1100001003', nullable: true })
  senderAddress?: string | null;

  @ApiPropertyOptional({
    example: [{ note: 'Payment for services' }],
    nullable: true,
  })
  meta?: any | null;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  updatedAt: Date;
}
