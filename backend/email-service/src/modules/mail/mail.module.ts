import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { ContactMailProcessor } from './mail.processor';

@Module({
  providers: [MailService, ContactMailProcessor],
  exports: [MailService],
})
export class MailModule {}
