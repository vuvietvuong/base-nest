import { Module } from '@nestjs/common';
import { EthereumService } from '@/modules/ethereum/ethereum.service';

@Module({
  providers: [EthereumService],
  exports: [EthereumService],
})
export class EthereumModule {}
