import { Global, Module } from '@nestjs/common';
import { ConstantsService } from './service/config.service';
import { DatabaseService } from './service/prisma.service';

@Global()
@Module({
  exports: [ConstantsService],
  providers: [ConstantsService, DatabaseService],
})
export class InfrastructureModule {}
