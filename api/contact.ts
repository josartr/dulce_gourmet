import type { IncomingMessage, ServerResponse } from 'node:http';
import process from 'node:process';

const RESEND_API_URL = 'https://api.resend.com/emails';
const DEFAULT_RESEND_FROM = 'Dulce & Gourmet <onboarding@resend.dev>';
const DEFAULT_RECIPIENT = 'dulceygourmet03@gmail.com';

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 6;
const rateLimitStore = new Map<string, number[]>();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface ContactPayload {
  inquiryType: 'cotizacion' | 'consulta';
  name: string;
  email: string;
  phone: string;
  orderType: string;
  quantity: string;
  eventDate: string;
  message: string;
}

function sendJson(
  res: ServerResponse,
  status: number,
  payload: Record<string, unknown>
): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  const rawForwarded = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (rawForwarded) {
    const first = rawForwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers['x-real-ip'];
  const rawRealIp = Array.isArray(realIp) ? realIp[0] : realIp;
  return rawRealIp?.trim() || req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > 1000) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, recent);
      }
    }
  }

  const timestamps = (rateLimitStore.get(ip) ?? []).filter((ts) => ts > windowStart);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return false;
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return true;
}

async function parseRequestBody(req: VercelRequest): Promise<{
  body?: unknown;
  status?: number;
  error?: string;
}> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        return { status: 413, error: 'El mensaje es demasiado extenso.' };
      }
      try {
        return { body: JSON.parse(req.body) };
      } catch {
        return { status: 400, error: 'Formato de solicitud inválido.' };
      }
    }
    if (Buffer.isBuffer(req.body)) {
      if (req.body.byteLength > MAX_BODY_BYTES) {
        return { status: 413, error: 'El mensaje es demasiado extenso.' };
      }
      try {
        return { body: JSON.parse(req.body.toString('utf8')) };
      } catch {
        return { status: 400, error: 'Formato de solicitud inválido.' };
      }
    }
    if (typeof req.body === 'object' && req.body !== null) {
      return { body: req.body };
    }
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  try {
    for await (const chunk of req) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        return { status: 413, error: 'El mensaje es demasiado extenso.' };
      }
      chunks.push(buf);
    }
  } catch {
    return { status: 400, error: 'No pudimos leer la solicitud.' };
  }

  const rawText = Buffer.concat(chunks).toString('utf8').trim();
  if (!rawText) {
    return { status: 400, error: 'Solicitud vacía.' };
  }

  try {
    return { body: JSON.parse(rawText) };
  } catch {
    return { status: 400, error: 'Formato de solicitud inválido.' };
  }
}

function validateContactPayload(body: unknown): {
  data?: ContactPayload;
  error?: string;
  isBot?: boolean;
} {
  if (!body || typeof body !== 'object') {
    return { error: 'Solicitud inválida.' };
  }

  const record = body as Record<string, unknown>;

  if (typeof record.website === 'string' && record.website.trim().length > 0) {
    return { isBot: true };
  }

  const inquiryType: 'cotizacion' | 'consulta' =
    record.inquiryType === 'consulta' ? 'consulta' : 'cotizacion';

  const name = stripHeaderBreaks(cleanString(record.name, 120));
  const email = stripHeaderBreaks(cleanString(record.email, 160)).toLowerCase();
  const phone = stripHeaderBreaks(cleanString(record.phone, 40));
  const orderType = stripHeaderBreaks(cleanString(record.orderType, 100));
  const quantity = stripHeaderBreaks(cleanString(record.quantity, 120));
  const rawDate = cleanString(record.eventDate, 20);
  const eventDate = ISO_DATE_PATTERN.test(rawDate) ? rawDate : '';
  const message = cleanString(record.message, 3000);

  if (name.length < 2) {
    return { error: 'Por favor ingresa tu nombre completo.' };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { error: 'Por favor ingresa un correo electrónico válido.' };
  }

  if (message.length < 5) {
    return { error: 'Por favor escribe un mensaje con los detalles de tu solicitud.' };
  }

  return {
    data: {
      inquiryType,
      name,
      email,
      phone,
      orderType,
      quantity,
      eventDate,
      message,
    },
  };
}

function buildEmailPlainText(data: ContactPayload): string {
  const isQuote = data.inquiryType === 'cotizacion';
  const lines: string[] = [
    isQuote
      ? 'Nueva solicitud de cotización — Dulce & Gourmet'
      : 'Nueva consulta desde la web — Dulce & Gourmet',
    '----------------------------------------',
    `Nombre: ${data.name}`,
    `Correo: ${data.email}`,
  ];

  if (data.phone) lines.push(`Teléfono / WhatsApp: ${data.phone}`);
  if (isQuote && data.orderType) lines.push(`Tipo de pedido: ${data.orderType}`);
  if (isQuote && data.quantity) lines.push(`Cantidad aproximada: ${data.quantity}`);
  if (isQuote && data.eventDate) lines.push(`Fecha estimada: ${data.eventDate}`);

  lines.push('', 'Mensaje:', data.message);
  return lines.join('\n');
}

function buildEmailHtml(data: ContactPayload): string {
  const isQuote = data.inquiryType === 'cotizacion';
  const heading = isQuote ? 'Nueva solicitud de cotización' : 'Nueva consulta general';

  const rows: Array<{ label: string; value: string }> = [
    { label: 'Nombre', value: data.name },
    { label: 'Correo', value: data.email },
  ];

  if (data.phone) rows.push({ label: 'Teléfono / WhatsApp', value: data.phone });
  if (isQuote && data.orderType) rows.push({ label: 'Tipo de pedido', value: data.orderType });
  if (isQuote && data.quantity) rows.push({ label: 'Cantidad aproximada', value: data.quantity });
  if (isQuote && data.eventDate) rows.push({ label: 'Fecha estimada', value: data.eventDate });

  const detailRowsHtml = rows
    .map(
      (row) => `
      <tr>
        <td style="padding:8px 0;color:#665B61;font-size:13px;width:165px;vertical-align:top;border-bottom:1px solid #EFECE8;">${escapeHtml(row.label)}</td>
        <td style="padding:8px 0;color:#261D22;font-size:14px;font-weight:500;vertical-align:top;border-bottom:1px solid #EFECE8;">${escapeHtml(row.value)}</td>
      </tr>`
    )
    .join('');

  return `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px;background-color:#FAF8F6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#261D22;">
    <div style="max-width:580px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E4DFDA;border-radius:14px;overflow:hidden;">
      <div style="background-color:#6F4D60;padding:22px 28px;color:#FFFFFF;">
        <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;opacity:0.85;">Dulce &amp; Gourmet · Catálogo Navidad</p>
        <h1 style="margin:6px 0 0;font-size:21px;font-weight:600;line-height:1.25;">${escapeHtml(heading)}</h1>
      </div>
      <div style="padding:26px 28px;">
        <table style="width:100%;border-collapse:collapse;">
          ${detailRowsHtml}
        </table>
        <div style="margin-top:20px;padding:16px;background-color:#FAF8F6;border:1px solid #E4DFDA;border-radius:10px;">
          <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#6F4D60;text-transform:uppercase;letter-spacing:0.06em;">Detalle del mensaje</p>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#261D22;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
        </div>
        <p style="margin:20px 0 0;font-size:12px;color:#665B61;">
          Puedes responder directamente a este correo para contactar a ${escapeHtml(data.name)}.
        </p>
      </div>
    </div>
  </body>
</html>`;
}

export default async function handler(
  req: VercelRequest,
  res: ServerResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { sent: false, error: 'Método no permitido.' });
    return;
  }

  const clientIp = getClientIp(req);
  if (!checkRateLimit(clientIp)) {
    sendJson(res, 429, {
      sent: false,
      error: 'Has enviado varias solicitudes seguidas. Intenta nuevamente en unos minutos.',
    });
    return;
  }

  const parsed = await parseRequestBody(req);
  if (parsed.error) {
    sendJson(res, parsed.status || 400, { sent: false, error: parsed.error });
    return;
  }

  const validation = validateContactPayload(parsed.body);
  if (validation.isBot) {
    sendJson(res, 200, { sent: true, configured: true });
    return;
  }

  if (!validation.data) {
    sendJson(res, 400, {
      sent: false,
      error: validation.error || 'Revisa los datos ingresados.',
    });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim() || '';
  if (!apiKey) {
    sendJson(res, 200, { sent: false, configured: false });
    return;
  }

  const data = validation.data;
  const configuredTo = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const toEmail = EMAIL_PATTERN.test(configuredTo) ? configuredTo : DEFAULT_RECIPIENT;
  const customFrom = stripHeaderBreaks(process.env.EMAIL_FROM || '');
  const fromAddress = customFrom || DEFAULT_RESEND_FROM;
  const subjectPrefix = data.inquiryType === 'cotizacion' ? 'Cotización' : 'Consulta';
  const subject = stripHeaderBreaks(`${subjectPrefix} Dulce & Gourmet — ${data.name}`);

  try {
    const response = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [toEmail],
        reply_to: data.email,
        subject,
        text: buildEmailPlainText(data),
        html: buildEmailHtml(data),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      const errorBody = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;
      const detail = errorBody?.message ? ` — ${errorBody.message}` : '';
      console.error(`[vercel/contact] Resend HTTP ${response.status}${detail}`);
      sendJson(res, 502, {
        sent: false,
        configured: true,
        error:
          'No pudimos enviar el correo automáticamente en este momento. Puedes enviarlo directo por WhatsApp o desde tu correo.',
      });
      return;
    }

    sendJson(res, 200, { sent: true, configured: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Resend error';
    console.error('[vercel/contact] Resend delivery failed:', message);
    sendJson(res, 502, {
      sent: false,
      configured: true,
      error:
        'No pudimos enviar el correo automáticamente en este momento. Puedes enviarlo directo por WhatsApp o desde tu correo.',
    });
  }
}
