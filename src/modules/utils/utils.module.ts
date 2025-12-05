import { Module } from '@nestjs/common';
import { EmailService } from '@/modules/utils/email.service';

@Module({
  imports: [],
  providers: [EmailService],
  exports: [EmailService],
})
export class UtilsModule {}
