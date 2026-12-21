import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import {
  HAS_LETTER,
  MaxUrls,
  NAME_ALLOWED,
  NoHiddenChars,
  NoHtmlOrScript,
  NoInvalidUtf8,
  NoRepetitiveText,
  NoShortenedUrls,
  SanitizeEmail,
  SanitizeText,
} from '../../../common/utils/sanitize-text.util';

export const CONTACT_SUBJECTS = [
  'Proyecto freelance',
  'Oportunidad laboral',
  'Colaboración técnica',
  'Consulta general',
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];

export class SendContactEmailDto {
  @SanitizeText()
  @IsString()
  @IsNotEmpty()
  @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres.' })
  @MaxLength(100)
  @Matches(HAS_LETTER, {
    message: 'El nombre debe contener al menos una letra.',
  })
  @Matches(NAME_ALLOWED, {
    message: 'El nombre contiene caracteres no permitidos.',
  })
  @NoInvalidUtf8({ message: 'El nombre contiene caracteres no válidos.' })
  @NoHtmlOrScript({
    message: 'No se permite código HTML ni scripts en el nombre.',
  })
  @NoRepetitiveText({
    message: 'El nombre contiene texto repetitivo no válido.',
  })
  name: string;

  @SanitizeEmail()
  @NoHiddenChars({
    message: 'El correo contiene caracteres ocultos o espacios.',
  })
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(254)
  email: string;

  @SanitizeText()
  @IsString()
  @IsNotEmpty()
  @IsIn(CONTACT_SUBJECTS, { message: 'Selecciona un asunto válido.' })
  subject: ContactSubject;

  @SanitizeText(true)
  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: 'El mensaje debe tener al menos 10 caracteres.' })
  @MaxLength(3000)
  @Matches(HAS_LETTER, {
    message: 'El mensaje debe contener texto legible.',
  })
  @NoInvalidUtf8({ message: 'El mensaje contiene caracteres no válidos.' })
  @NoHtmlOrScript({
    message: 'No se permite código HTML ni scripts en el mensaje.',
  })
  @NoRepetitiveText({
    message: 'El mensaje contiene texto repetitivo no válido.',
  })
  @NoShortenedUrls({
    message: 'No se permiten enlaces acortados en el mensaje.',
  })
  @MaxUrls(5, {
    message: 'No se permiten más de 5 enlaces en el mensaje.',
  })
  message: string;

  @IsOptional()
  @IsString()
  hp_contact?: string;
}
