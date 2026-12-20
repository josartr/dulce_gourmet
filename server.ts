import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DEFAULT_RECIPIENT = 'dulceygourmet03@gmail.com';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 6;
const rateLimitStore = new Map<string, number[]>();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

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

  const rawType = record.inquiryType;
  const inquiryType: 'cotizacion' | 'consulta' =
    rawType === 'consulta' ? 'consulta' : 'cotizacion';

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

const RESEND_API_URL = 'https://api.resend.com/emails';
const DEFAULT_RESEND_FROM = 'Dulce & Gourmet <onboarding@resend.dev>';

function getRecipientEmail(): string {
  const configured = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  return EMAIL_PATTERN.test(configured) ? configured : DEFAULT_RECIPIENT;
}

async function sendViaResend(
  data: ContactPayload,
  subject: string,
  toEmail: string
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim() || '';
  const customFrom = stripHeaderBreaks(process.env.EMAIL_FROM || '');
  const fromAddress = customFrom || DEFAULT_RESEND_FROM;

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
    throw new Error(`Resend HTTP ${response.status}${detail}`);
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        sent: false,
        error: 'Has enviado varias solicitudes seguidas. Intenta nuevamente en unos minutos.',
      });
      return;
    }

    const validation = validateContactPayload(req.body);
    if (validation.isBot) {
      res.status(200).json({ sent: true, configured: true });
      return;
    }

    if (!validation.data) {
      res.status(400).json({
        sent: false,
        error: validation.error || 'Revisa los datos ingresados.',
      });
      return;
    }

    if (!process.env.RESEND_API_KEY?.trim()) {
      res.status(200).json({
        sent: false,
        configured: false,
      });
      return;
    }

    const data = validation.data;
    const toEmail = getRecipientEmail();
    const subjectPrefix =
      data.inquiryType === 'cotizacion' ? 'Cotización' : 'Consulta';
    const subject = stripHeaderBreaks(
      `${subjectPrefix} Dulce & Gourmet — ${data.name}`
    );

    try {
      await sendViaResend(data, subject, toEmail);
      res.status(200).json({ sent: true, configured: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Resend error';
      console.error('[contact] Resend delivery failed:', message);
      res.status(502).json({
        sent: false,
        configured: true,
        error:
          'No pudimos enviar el correo automáticamente en este momento. Puedes enviarlo directo por WhatsApp o desde tu correo.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexHtmlPath)) {
        res.sendFile(indexHtmlPath);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dulce & Gourmet server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
