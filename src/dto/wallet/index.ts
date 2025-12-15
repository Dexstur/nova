import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { Currency } from 'src/types';

export class CreateWalletDto {
  @ApiProperty({ enum: Currency, enumName: 'Currency', example: Currency.USD })
  @IsEnum(Currency)
  currency: Currency;
}

export class GetWalletDto {
  @ApiProperty({
    example: '1100001001',
    description: 'Wallet address (account number)',
  })
  @IsString()
  @IsNotEmpty()
  address: string;
}
