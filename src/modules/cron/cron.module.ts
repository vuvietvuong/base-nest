import { Module } from '@nestjs/common';
import { EthereumModule } from '@/modules/ethereum/ethereum.module';

@Module({
  imports: [EthereumModule],
  providers: [],
})
export class CronModule {}
