import {
  Body,
  Controller,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { RealIpThrottlerGuard } from '../../common/guards/real-ip-throttler.guard';
import { ContactService } from './contact.service';
import { SendContactEmailDto } from './dto/send-contact-email.dto';

@UseGuards(RealIpThrottlerGuard)
@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post('messages')
  @HttpCode(HttpStatus.ACCEPTED)
  async sendMessage(
    @Body() dto: SendContactEmailDto,
    @Headers('user-agent') userAgent?: string,
  ) {
    return this.contactService.enqueueContactEmail(dto, userAgent);
  }
}
