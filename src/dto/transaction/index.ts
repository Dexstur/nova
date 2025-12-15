import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationDto } from '../base';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';
import { TransactionStatus, TransactionType } from 'generated/prisma/enums';

export class FundTransactionDto {
  @ApiProperty({ example: '1100001001', description: 'Wallet address to fund' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({ example: 100, description: 'Amount to fund' })
  @IsNumber()
  @IsPositive()
  @Min(1)
  amount: number;

  @ApiPropertyOptional({
    example: 'TXN_REF_123456',
    description:
      'Optional transaction reference (must be unique, auto generated if absent)',
  })
  @IsOptional()
  @IsString()
  @MinLength(6)
  reference?: string;
}

export class DebitTransactionDto {
  @ApiProperty({
    example: '1100001001',
    description: 'Wallet address to debit from',
  })
  @IsString()
  @IsNotEmpty()
  walletAddress: string;

  @ApiProperty({
    example: 50,
    description: 'Amount to debit',
  })
  @IsNumber()
  @IsPositive()
  @Min(1)
  amount: number;

  @ApiProperty({
    example: '1100001002',
    description: 'Beneficiary wallet address',
  })
  @IsString()
  @IsNotEmpty()
  beneficiaryAddress: string;

  @ApiPropertyOptional({
    example: 'TXN_REF_123456',
    description:
      'Optional transaction reference (must be unique, auto generated if absent)',
  })
  @IsOptional()
  @IsString()
  @MinLength(6)
  reference?: string;
}

export class TransactionHistoryDto extends PaginationDto {
  @ApiPropertyOptional({
    description:
      'Search term to filter transactions by reference, sender or recipient (partial matching compatible)',
  })
  search?: string;

  @ApiPropertyOptional({
    description: 'Filter transactions by type (CREDIT or DEBIT)',
    enum: TransactionType,
  })
  @IsOptional()
  @IsEnum(TransactionType)
  type?: TransactionType;

  @ApiPropertyOptional({
    description: 'Filter transactions by status (PENDING, SUCCESS, FAILED)',
    enum: TransactionStatus,
  })
  @IsOptional()
  @IsEnum(TransactionStatus)
  status?: TransactionStatus;
}
