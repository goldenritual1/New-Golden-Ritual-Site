import dns from 'dns/promises';
import nodemailer from 'nodemailer';

export const BRAND_NAME = 'Golden Ritual';
export const DEFAULT_SENDER_EMAIL = 'contact@shopgoldenritual.com';
export const DEFAULT_FROM_HEADER = `${BRAND_NAME} <${DEFAULT_SENDER_EMAIL}>`;

export interface NativeEmailAttachment {
  filename: string;
  path: string;
  cid: string;
}

export interface NativeEmailPayload {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  attachments?: NativeEmailAttachment[];
  /** Optional HTML version using HTTPS URLs if sent via Resend fallback */
  externalHtml?: string;
}

export interface NativeSendResult {
  sent: boolean;
  provider: 'native-smtp' | 'resend' | 'unconfigured';
  from: string;
  messageId?: string;
}

interface SmtpEndpoint {
  host: string;
  port: number;
  secure: boolean;
}

let cachedAutoEndpoints: SmtpEndpoint[] | null = null;

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function extractEmailAddress(fromHeader: string): string {
  const match = fromHeader.match(/<([^>]+)>/);
  return (match ? match[1] : fromHeader).trim().toLowerCase();
}

function mapMxExchangeToEndpoints(exchange: string): SmtpEndpoint[] {
  const lower = exchange.toLowerCase();

  if (lower.includes('zoho.com')) {
    return [
      { host: 'smtppro.zoho.com', port: 465, secure: true },
      { host: 'smtp.zoho.com', port: 465, secure: true },
    ];
  }
  if (lower.includes('zoho.eu')) {
    return [
      { host: 'smtppro.zoho.eu', port: 465, secure: true },
      { host: 'smtp.zoho.eu', port: 465, secure: true },
    ];
  }
  if (lower.includes('google.com') || lower.includes('googlemail.com')) {
    return [{ host: 'smtp.gmail.com', port: 465, secure: true }];
  }
  if (lower.includes('outlook.com') || lower.includes('protection.outlook.com')) {
    return [{ host: 'smtp.office365.com', port: 587, secure: false }];
  }
  if (lower.includes('privateemail.com')) {
    return [{ host: 'mail.privateemail.com', port: 465, secure: true }];
  }
  if (lower.includes('secureserver.net')) {
    return [{ host: 'smtpout.secureserver.net', port: 465, secure: true }];
  }
  if (lower.includes('hostinger.com')) {
    return [{ host: 'smtp.hostinger.com', port: 465, secure: true }];
  }
  if (lower.includes('fastmail.com') || lower.includes('messagingengine.com')) {
    return [{ host: 'smtp.fastmail.com', port: 465, secure: true }];
  }

  return [{ host: exchange, port: 587, secure: false }];
}

async function resolveSmtpEndpoints(senderDomain: string): Promise<SmtpEndpoint[]> {
  const configuredHost = (process.env.SMTP_HOST || '').trim();
  const configuredPort = Number(process.env.SMTP_PORT);

  if (configuredHost) {
    const port = Number.isFinite(configuredPort) && configuredPort > 0 ? configuredPort : 465;
    return [{ host: configuredHost, port, secure: port === 465 }];
  }

  if (cachedAutoEndpoints) {
    return cachedAutoEndpoints;
  }

  try {
    // Only inspect MX records for the trusted server-configured sender domain
    const mxRecords = await dns.resolveMx(senderDomain);
    if (mxRecords.length > 0) {
      mxRecords.sort((a, b) => a.priority - b.priority);
      cachedAutoEndpoints = mapMxExchangeToEndpoints(mxRecords[0].exchange);
      return cachedAutoEndpoints;
    }
  } catch {
    // Fall through to Zoho Mail defaults for shopgoldenritual.com
  }

  cachedAutoEndpoints = [
    { host: 'smtppro.zoho.com', port: 465, secure: true },
    { host: 'smtp.zoho.com', port: 465, secure: true },
  ];
  return cachedAutoEndpoints;
}

/**
 * Native transactional email sender for contact@shopgoldenritual.com.
 *
 * Uses authenticated TLS SMTP directly through the mailbox provider of
 * contact@shopgoldenritual.com (auto-detected via MX records, e.g. Zoho Mail),
 * with optional Resend API fallback if RESEND_API_KEY is provided instead.
 */
export async function sendNativeEmail(payload: NativeEmailPayload): Promise<NativeSendResult> {
  const fromHeader = sanitizeHeader((process.env.EMAIL_FROM || '').trim() || DEFAULT_FROM_HEADER);
  const senderAddress = extractEmailAddress(fromHeader);
  const senderDomain = senderAddress.split('@')[1] || 'shopgoldenritual.com';
  const replyTo = sanitizeHeader(payload.replyTo || senderAddress);

  const smtpUser = (process.env.SMTP_USER || '').trim() || senderAddress;
  const smtpPass = (process.env.SMTP_PASS || '').trim();
  const resendApiKey = (process.env.RESEND_API_KEY || '').trim();

  // Primary: Native SMTP directly from contact@shopgoldenritual.com
  if (smtpPass) {
    const endpoints = await resolveSmtpEndpoints(senderDomain);
    let lastError: unknown = null;

    for (const endpoint of endpoints) {
      const transporter = nodemailer.createTransport({
        host: endpoint.host,
        port: endpoint.port,
        secure: endpoint.secure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        tls: {
          minVersion: 'TLSv1.2',
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      });

      try {
        const info = await transporter.sendMail({
          from: fromHeader,
          replyTo,
          envelope: {
            from: senderAddress,
            to: payload.to,
          },
          to: payload.to,
          subject: sanitizeHeader(payload.subject),
          text: payload.text,
          html: payload.html,
          attachments: payload.attachments,
        });

        transporter.close();
        return {
          sent: true,
          provider: 'native-smtp',
          from: senderAddress,
          messageId: info.messageId,
        };
      } catch (err) {
        transporter.close();
        lastError = err;
      }
    }

    throw lastError instanceof Error ? lastError : new Error('Native SMTP delivery failed.');
  }

  // Optional fallback if RESEND_API_KEY is configured instead of SMTP_PASS
  if (resendApiKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromHeader,
        reply_to: replyTo,
        to: [payload.to],
        subject: sanitizeHeader(payload.subject),
        text: payload.text,
        html: payload.externalHtml ?? payload.html,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend delivery failed with status ${response.status}`);
    }

    const data = (await response.json().catch(() => null)) as { id?: string } | null;
    return {
      sent: true,
      provider: 'resend',
      from: senderAddress,
      messageId: data?.id,
    };
  }

  return {
    sent: false,
    provider: 'unconfigured',
    from: senderAddress,
  };
}
