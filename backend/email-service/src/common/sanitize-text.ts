import { Transform } from 'class-transformer';
import { registerDecorator, ValidationOptions } from 'class-validator';

/* ------------------------------------------------------------------ */
/* Sanitización (Transform)                                            */
/* ------------------------------------------------------------------ */

// Zero-width, bidi, tag chars, caracteres "vacíos" y de control
// (se conservan \t \n \r; se tratan después)
const INVISIBLES =
  /[\u200B-\u200D\u2060\uFEFF\u115F\u1160\u3164\uFFA0\u202A-\u202E\u2066-\u2069\u{E0000}-\u{E007F}\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/gu;
// Misma regex SIN flag g (con g, .test() guarda estado en lastIndex)
const INVISIBLES_TEST =
  /[\u200B-\u200D\u2060\uFEFF\u115F\u1160\u3164\uFFA0\u202A-\u202E\u2066-\u2069\u{E0000}-\u{E007F}\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/u;

export function sanitizeText(value: unknown, multiline = false): unknown {
  if (typeof value !== 'string') return value;

  let t = value.normalize('NFKC').replace(INVISIBLES, '');

  if (multiline) {
    t = t
      .replace(/\r\n?/g, '\n') // \r\n y \r -> \n
      .replace(/[ \t]+/g, ' ') // espacios/tabs repetidos
      .replace(/ ?\n ?/g, '\n')
      .replace(/\n{3,}/g, '\n\n'); // máximo 1 línea vacía seguida
  } else {
    t = t.replace(/\s+/g, ' '); // evita header injection (\r \n \t)
  }
  return t.trim();
}

/** Para name, subject y message. */
export const SanitizeText = (multiline = false) =>
  Transform(({ value }) => sanitizeText(value, multiline));

/**
 * Para email: solo NFKC + trim + minúsculas.
 * NO elimina invisibles: si los trae, @NoHiddenChars() lo rechaza
 * (así no se acepta un correo distinto al que escribió la persona).
 */
export const SanitizeEmail = () =>
  Transform(({ value }) =>
    typeof value === 'string'
      ? value.normalize('NFKC').trim().toLowerCase()
      : value,
  );

/** Escapar antes de insertar datos del usuario en un correo HTML. */
export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ------------------------------------------------------------------ */
/* Regex simples (lineales, sin backreferences ni cuantificadores      */
/* anidados => sin riesgo de ReDoS)                                    */
/* ------------------------------------------------------------------ */

export const HAS_LETTER = /\p{L}/u;

// Solo letras Unicode, marcas (acentos), espacio, apóstrofo, punto y guion.
export const NAME_ALLOWED = /^[\p{L}\p{M}][\p{L}\p{M}' .-]*$/u;

/* ------------------------------------------------------------------ */
/* Detección de links                                                  */
/* ------------------------------------------------------------------ */

const COMMON_TLDS = new Set([
  'com', 'net', 'org', 'io', 'mx', 'dev', 'app', 'co', 'info', 'biz', 'xyz',
  'top', 'site', 'online', 'shop', 'store', 'link', 'click', 'ru', 'cn', 'tk',
  'ml', 'ga', 'cf', 'gq', 'me', 'tv', 'ly', 'gl', 'is', 'es', 'us', 'uk', 'de',
  'fr', 'br', 'ar', 'cl', 'pe', 'edu', 'gov', 'cc', 'ws', 'live', 'fun', 'icu',
  'vip', 'club', 'work', 'page', 'cloud', 'tech', 'ai',
]);

const SHORTENERS = [
  'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd', 'ow.ly', 'buff.ly',
  'rebrand.ly', 'cutt.ly', 'shorturl.at', 't.ly', 'rb.gy', 'tiny.cc',
  'bl.ink', 'lnkd.in', 's.id', 'v.gd', 'soo.gd', 'clck.ru', 'qr.ae',
];

// El punto es separador obligatorio => sin backtracking catastrófico.
const HOST_RE =
  /^(?:https?:\/\/)?((?:[a-z0-9-]+\.)+[a-z]{2,24})(?::\d{1,5})?(?:[/?#].*)?$/i;

/** Devuelve los hosts de los links encontrados (soporta algo[.]com y hxxp://). */
export function extractLinks(text: string): string[] {
  const hosts: string[] = [];

  for (const raw of text.split(/\s+/)) {
    if (!raw || raw.length > 2048) continue;

    const token = raw
      .replace(/\[\.\]|\(\.\)|\{\.\}/g, '.')
      .replace(/^hxxp/i, 'http')
      .replace(/^[("'<[]+/, '')
      .replace(/[)"'>\],.;:!?]+$/, '');

    const m = HOST_RE.exec(token);
    if (!m) continue;

    const host = m[1].toLowerCase();
    const hasScheme = /^https?:\/\//i.test(token);
    const hasWww = host.startsWith('www.');
    const tld = host.slice(host.lastIndexOf('.') + 1);

    // Sin esquema ni www solo cuenta si el TLD es común (evita "Hola.Gracias")
    if (hasScheme || hasWww || COMMON_TLDS.has(tld)) {
      hosts.push(host.replace(/^www\./, ''));
    }
  }
  return hosts;
}

/* ------------------------------------------------------------------ */
/* Reglas personalizadas (funciones, no regex)                         */
/* ------------------------------------------------------------------ */

function createRule(
  name: string,
  test: (v: string) => boolean,
  defaultMessage: string,
) {
  return (options?: ValidationOptions) =>
    (object: object, propertyName: string) =>
      registerDecorator({
        name,
        target: object.constructor,
        propertyName,
        options: { message: defaultMessage, ...options },
        validator: {
          validate: (v: unknown) => typeof v === 'string' && test(v),
        },
      });
}

// Surrogates sueltos (UTF-16 inválido) o carácter de reemplazo U+FFFD
const LONE_SURROGATE =
  /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/;

export const NoInvalidUtf8 = createRule(
  'noInvalidUtf8',
  (v) => !v.includes('\uFFFD') && !LONE_SURROGATE.test(v),
  'El texto contiene caracteres no válidos.',
);

// Etiquetas reales (<b>, </div>, <!--), esquemas peligrosos, Data URIs y manejadores inline (on*=).
// No bloquea "a < b" ni "<3".
const HTML_TAG = /<\s*\/?\s*[a-z!][^<>]{0,500}>/i;
const DANGEROUS_SCHEME =
  /(?:javascript|vbscript)\s*:|data\s*:\s*(?:[a-z0-9.+-]+\/[a-z0-9.+-]+|[^,\s]*;base64,)/i;
const INLINE_HANDLER = /\bon[a-z]{2,}\s*=/i;

export const NoHtmlOrScript = createRule(
  'noHtmlOrScript',
  (v) =>
    !HTML_TAG.test(v) && !DANGEROUS_SCHEME.test(v) && !INLINE_HANDLER.test(v),
  'No se permite código HTML ni scripts.',
);

function isRepetitive(t: string): boolean {
  // 1. El mismo carácter 8+ veces seguidas (ej. "aaaaaaaa")
  let run = 1;
  for (let i = 1; i < t.length; i++) {
    run = t[i] === t[i - 1] ? run + 1 : 1;
    if (run >= 8) return true;
  }

  const words = t.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

  // 2. La misma palabra 3+ veces seguidas (ej. "Compra compra compra")
  let wr = 1;
  for (let i = 1; i < words.length; i++) {
    wr = words[i] === words[i - 1] ? wr + 1 : 1;
    if (wr >= 3) return true;
  }

  // 3. Muy poca variedad de palabras
  if (words.length >= 12 && new Set(words).size / words.length < 0.25) {
    return true;
  }

  // 4. Textos largos hechos con ≤3 caracteres distintos
  const compact = t.replace(/\s/g, '');
  if (compact.length >= 30 && new Set(compact).size <= 3) return true;

  return false;
}

export const NoRepetitiveText = createRule(
  'noRepetitiveText',
  (v) => !isRepetitive(v),
  'El texto contiene repeticiones no válidas.',
);

export const NoShortenedUrls = createRule(
  'noShortenedUrls',
  (v) =>
    !extractLinks(v).some((h) =>
      SHORTENERS.some((s) => h === s || h.endsWith('.' + s)),
    ),
  'No se permiten enlaces acortados.',
);

export const MaxUrls = (max: number, options?: ValidationOptions) =>
  createRule(
    'maxUrls',
    (v) => extractLinks(v).length <= max,
    `No se permiten más de ${max} enlaces.`,
  )(options);

/** Rechaza invisibles o espacios dentro del valor (para email). */
export const NoHiddenChars = createRule(
  'noHiddenChars',
  (v) => !INVISIBLES_TEST.test(v) && !/\s/.test(v),
  'El valor contiene caracteres ocultos o espacios.',
);
