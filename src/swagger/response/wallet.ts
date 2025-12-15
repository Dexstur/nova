import { ApiProperty } from '@nestjs/swagger';
import { SWallet } from '../entity';
import { StandardResponse } from './base';

export class WalletResponse extends StandardResponse<SWallet> {
  @ApiProperty({ type: SWallet })
  data: SWallet;
}

export class WalletListResponse extends StandardResponse<SWallet[]> {
  @ApiProperty({ type: [SWallet] })
  data: SWallet[];
}
