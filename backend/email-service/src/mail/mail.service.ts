import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { SendContactEmailDto } from './dto/send-contact-email.dto';

@Injectable()
export class MailService {
  private readonly sesClient: SESv2Client;
  private readonly fromEmail: string;
  private readonly toEmail: string;
  private readonly logger = new Logger(MailService.name);

  constructor(private readonly configService: ConfigService) {
    this.sesClient = new SESv2Client({
      region: this.configService.get<string>('AWS_REGION', 'us-east-2'),
      credentials: {
        accessKeyId: this.configService.getOrThrow<string>('AWS_ACCESS_KEY_ID'),
        secretAccessKey: this.configService.getOrThrow<string>(
          'AWS_SECRET_ACCESS_KEY',
        ),
      },
    });
    this.fromEmail = this.configService.getOrThrow<string>('SES_FROM_EMAIL');
    this.toEmail = this.configService.get<string>(
      'SES_TO_EMAIL',
      this.fromEmail,
    );
  }

  async sendContactEmail(dto: SendContactEmailDto): Promise<void> {
    const safeName = dto.name.replace(/[\r\n]+/g, ' ').trim();
    const safeEmail = dto.email.replace(/[\r\n]+/g, '').trim();
    const safeSubject = dto.subject
      ? dto.subject.replace(/[\r\n]+/g, ' ').trim()
      : '';

    const subjectLine = safeSubject
      ? `Contacto de portafolio [${safeSubject}]: ${safeName}`
      : `Contacto de portafolio: ${safeName}`;

    const bodyLines = [
      `De: ${safeName} <${safeEmail}>`,
      ...(safeSubject ? [`Asunto: ${safeSubject}`] : []),
      '',
      dto.message.trim(),
    ];

    const command = new SendEmailCommand({
      FromEmailAddress: this.fromEmail,
      Destination: {
        ToAddresses: [this.toEmail],
      },
      ReplyToAddresses: [safeEmail],
      Content: {
        Simple: {
          Subject: {
            Data: subjectLine,
            Charset: 'UTF-8',
          },
          Body: {
            Text: {
              Data: bodyLines.join('\n'),
              Charset: 'UTF-8',
            },
          },
        },
      },
    });

    try {
      const result = await this.sesClient.send(command);
      this.logger.log(
        `Correo de contacto enviado correctamente (MessageId: ${result.MessageId})`,
      );
    } catch (error) {
      this.logger.error(
        'Error al enviar correo con Amazon SES',
        error instanceof Error ? error.stack : String(error),
      );
      throw new InternalServerErrorException(
        'No se pudo enviar el mensaje en este momento.',
      );
    }
  }
}
