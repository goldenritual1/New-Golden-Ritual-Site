import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DEFAULT_SENDER_EMAIL, sendNativeEmail, type NativeEmailAttachment } from './src/server/nativeMailer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const COUPON_CODE = 'GR15';
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_IP = 5;
const MAX_REQUESTS_PER_EMAIL = 2;

const ipHits = new Map<string, number[]>();
const emailHits = new Map<string, number[]>();

function isRateLimited(store: Map<string, number[]>, key: string, limit: number): boolean {
  const now = Date.now();
  const recent = (store.get(key) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= limit) {
    store.set(key, recent);
    return true;
  }
  recent.push(now);
  store.set(key, recent);
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderValue(input: string): string {
  return input.replace(/[\r\n\t]+/g, ' ').trim();
}

function getSafeStoreUrl(): string {
  const raw = (process.env.APP_URL || '').trim();
  if (raw && raw !== 'MY_APP_URL') {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fall through to default storefront URL
    }
  }
  return 'https://shopgoldenritual.com';
}


const BRAND_ASSET_FILES = {
  logo: {
    cid: 'golden-ritual-logo',
    filename: 'golden-ritual-logo.png',
    publicUrlPath: '/assets/aistudio/97F32AEC-45DF-493B-BA9F-9ED04F29FD3E_54347fc3.png',
    diskPath: path.resolve(__dirname, 'public/assets/aistudio/97F32AEC-45DF-493B-BA9F-9ED04F29FD3E_54347fc3.png'),
  },
  stick: {
    cid: 'golden-ritual-stick',
    filename: 'dark-spot-remover-stick.png',
    publicUrlPath: '/assets/aistudio/3EFE93E6-4E72-4131-B4FA-523ECB1F3C7E_5f5a75d2.png',
    diskPath: path.resolve(__dirname, 'public/assets/aistudio/3EFE93E6-4E72-4131-B4FA-523ECB1F3C7E_5f5a75d2.png'),
  },
  refill: {
    cid: 'golden-ritual-refill',
    filename: 'duo-glow-refill.jpg',
    publicUrlPath: '/assets/aistudio/6D8FD5C5-9648-4F5D-9FF4-2349F01EACCF_04ce838b.jpg',
    diskPath: path.resolve(__dirname, 'public/assets/aistudio/6D8FD5C5-9648-4F5D-9FF4-2349F01EACCF_04ce838b.jpg'),
  },
} as const;

function getInlineBrandAttachments(): NativeEmailAttachment[] {
  const list: NativeEmailAttachment[] = [];
  for (const asset of Object.values(BRAND_ASSET_FILES)) {
    if (fs.existsSync(asset.diskPath)) {
      list.push({
        filename: asset.filename,
        path: asset.diskPath,
        cid: asset.cid,
      });
    }
  }
  return list;
}

function renderWelcomeHtml(params: {
  safeName: string;
  safeShopUrl: string;
  safeSubscribeUrl: string;
  logoSrc: string;
  stickSrc: string;
  refillSrc: string;
}): string {
  const { safeName, safeShopUrl, safeSubscribeUrl, logoSrc, stickSrc, refillSrc } = params;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Welcome to Golden Ritual</title>
  </head>
  <body style="margin:0;padding:0;background-color:#FAF6F0;font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#141414;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAF6F0;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border-radius:26px;overflow:hidden;border:1px solid #EFE1CE;box-shadow:0 12px 32px rgba(67,31,9,0.06);">
            <!-- Peach Brand Header with Official Golden Ritual Logo -->
            <tr>
              <td align="center" style="background-color:#FAD6B0;padding:24px 32px 22px 32px;">
                <a href="${safeShopUrl}" style="display:inline-block;text-decoration:none;">
                  <img src="${logoSrc}" alt="golden ritual." width="190" style="display:block;width:190px;max-width:100%;height:auto;border:0;" />
                </a>
              </td>
            </tr>

            <!-- Signature Tri-Color Brand Identity Bar (Turmeric Orange · Golden Yellow · Botanical Sage) -->
            <tr>
              <td style="padding:0;line-height:0;font-size:0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td width="46%" height="5" style="background-color:#EB631B;height:5px;line-height:5px;font-size:0;">&nbsp;</td>
                    <td width="27%" height="5" style="background-color:#F7C41D;height:5px;line-height:5px;font-size:0;">&nbsp;</td>
                    <td width="27%" height="5" style="background-color:#8E9F5B;height:5px;line-height:5px;font-size:0;">&nbsp;</td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Welcome Hero + Product Feature -->
            <tr>
              <td style="padding:36px 32px 24px 32px;text-align:center;">
                <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#D95D00;">
                  Welcome to Golden Ritual
                </p>
                <h1 style="margin:0 0 14px 0;font-size:32px;line-height:1.12;font-weight:700;letter-spacing:-0.025em;color:#431F09;">
                  So glad you’re here, ${safeName}.
                </h1>
                <p style="margin:0 auto 24px auto;max-width:450px;font-size:15px;line-height:1.6;color:#4A4642;">
                  Thank you for unwrapping your gift with us. Enjoy <strong>15% off</strong> our refillable Turmeric, Kojic Acid &amp; Vitamin C <strong>Dark Spot Remover Stick</strong> — crafted to brighten melanin-rich skin cleanly, without soggy bar soap.
                </p>

                <!-- Product Spotlight + Code Card Row -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAF6F0;border-radius:20px;border:1px solid #EFE4D6;margin:0 auto 24px auto;">
                  <tr>
                    <td width="42%" align="center" valign="middle" style="padding:18px 12px 18px 18px;">
                      <img src="${stickSrc}" alt="Golden Ritual Turmeric Dark Spot Remover Stick" width="150" style="display:block;width:150px;max-width:100%;height:auto;border-radius:14px;border:0;" />
                    </td>
                    <td width="58%" align="center" valign="middle" style="padding:20px 20px 20px 8px;">
                      <p style="margin:0 0 6px 0;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#6E6A66;">
                        Your 15% Off Welcome Gift
                      </p>
                      <table role="presentation" cellspacing="0" cellpadding="0" align="center" style="margin:0 auto 14px auto;">
                        <tr>
                          <td style="background-color:#FFFFFF;border:1.5px dashed #EB631B;border-radius:14px;padding:12px 24px;text-align:center;">
                            <p style="margin:0;font-size:28px;font-weight:800;letter-spacing:0.2em;color:#0E6B34;line-height:1;">
                              ${COUPON_CODE}
                            </p>
                          </td>
                        </tr>
                      </table>
                      <a href="${safeShopUrl}" style="display:inline-block;background-color:#431F09;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:600;padding:13px 24px;border-radius:9999px;">
                        Shop With 15% Off
                      </a>
                    </td>
                  </tr>
                </table>

                <!-- Brand Identity Trust Pillars (matching bottle icons) -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 auto 6px auto;">
                  <tr>
                    <td width="33.3%" align="center" style="padding:6px 4px;">
                      <span style="display:inline-block;background-color:#431F09;color:#FAD6B0;font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;padding:6px 12px;border-radius:9999px;">
                        No Bleaching
                      </span>
                    </td>
                    <td width="33.3%" align="center" style="padding:6px 4px;">
                      <span style="display:inline-block;background-color:#431F09;color:#FAD6B0;font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;padding:6px 12px;border-radius:9999px;">
                        100% Natural
                      </span>
                    </td>
                    <td width="33.3%" align="center" style="padding:6px 4px;">
                      <span style="display:inline-block;background-color:#431F09;color:#FAD6B0;font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;padding:6px 12px;border-radius:9999px;">
                        Paraben Free
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Exclusive Glow Subscription Offer Card with Duo Glow Refill -->
            <tr>
              <td style="padding:8px 32px 34px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:linear-gradient(180deg,#FFF3E2 0%,#FAD6B0 100%);border-radius:22px;border:1px solid #F0C493;">
                  <tr>
                    <td style="padding:26px 24px 24px 24px;text-align:center;">
                      <p style="margin:0 0 6px 0;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#B84A00;">
                        Exclusive Glow Subscription Offer
                      </p>
                      <h2 style="margin:0 0 12px 0;font-size:23px;line-height:1.18;font-weight:700;letter-spacing:-0.02em;color:#431F09;">
                        Subscribe &amp; Save 20% + Free US Shipping
                      </h2>
                      <p style="margin:0 auto 18px auto;max-width:440px;font-size:14px;line-height:1.55;color:#431F09;">
                        Consistent daily rituals deliver visibly brighter, even-toned skin. Join our Auto-Refill Subscription for fresh <strong>Duo Glow Refills</strong> delivered automatically:
                      </p>

                      <!-- Refill Photo + Perks Side-by-Side -->
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:rgba(255,255,255,0.78);border-radius:16px;margin:0 auto 20px auto;">
                        <tr>
                          <td width="38%" align="center" valign="middle" style="padding:14px 10px 14px 14px;">
                            <img src="${refillSrc}" alt="Golden Ritual Duo Glow Refill" width="132" style="display:block;width:132px;max-width:100%;height:auto;border-radius:12px;border:0;" />
                          </td>
                          <td width="62%" align="left" valign="middle" style="padding:14px 16px 14px 6px;font-size:13px;line-height:1.65;color:#431F09;">
                            <div style="margin-bottom:6px;"><strong style="color:#0E6B34;">&#10003;</strong> <strong>20% off every delivery</strong> — our deepest savings</div>
                            <div style="margin-bottom:6px;"><strong style="color:#0E6B34;">&#10003;</strong> <strong>Free contiguous US shipping</strong> every refill</div>
                            <div><strong style="color:#0E6B34;">&#10003;</strong> <strong>Flexible cadence</strong> — pause, skip, or cancel anytime</div>
                          </td>
                        </tr>
                      </table>

                      <a href="${safeSubscribeUrl}" style="display:inline-block;background-color:#EB631B;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:700;padding:14px 28px;border-radius:9999px;">
                        Claim 20% Off Subscription
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Matching Brand Footer (#FAD6B0 with Brown Text & Logo) -->
            <tr>
              <td align="center" style="background-color:#FAD6B0;padding:24px 32px;text-align:center;">
                <img src="${logoSrc}" alt="golden ritual." width="132" style="display:block;margin:0 auto 10px auto;width:132px;max-width:100%;height:auto;border:0;" />
                <p style="margin:0 0 6px 0;font-size:12px;font-weight:500;color:#431F09;">
                  Made for melanin-rich skin &middot; 100% natural turmeric &middot; No bleaching agents
                </p>
                <p style="margin:0;font-size:12px;color:#431F09;">
                  Questions? Reply directly to <a href="mailto:${DEFAULT_SENDER_EMAIL}" style="color:#431F09;font-weight:700;text-decoration:underline;">${DEFAULT_SENDER_EMAIL}</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildWelcomeEmail(firstName: string, storeUrl: string) {
  const safeName = escapeHtml(firstName);
  const safeShopUrl = escapeHtml(`${storeUrl}/#catalog`);
  const safeSubscribeUrl = escapeHtml(`${storeUrl}/#product-refill-duo-8-week`);

  const subject = `Welcome to Golden Ritual, ${sanitizeHeaderValue(firstName)} — Your 15% Off Code + Exclusive Subscription Offer`;

  const text = [
    `Welcome to Golden Ritual, ${firstName}!`,
    '',
    `Thank you for joining the Golden Ritual community. Your 15% off welcome gift is ready to use right now:`,
    '',
    `  Welcome Code: ${COUPON_CODE}`,
    `  Save 15% off your first order at ${storeUrl}/#catalog`,
    '',
    'No Bleaching · 100% Natural Turmeric · Paraben Free · Made for Melanin-Rich Skin',
    '',
    '--------------------------------------------------',
    'EXCLUSIVE OFFER: SUBSCRIBE & SAVE 20% + FREE SHIPPING',
    '--------------------------------------------------',
    'Consistent daily rituals deliver the brightest results on stubborn dark spots.',
    'Upgrade to our Golden Ritual Auto-Refill Subscription today and enjoy:',
    '- 20% off every single delivery (our deepest savings)',
    '- Free contiguous US shipping on every refill order',
    '- Fresh Turmeric, Kojic Acid & Vitamin C Duo Glow Refills delivered every 30, 60, or 90 days',
    '- Pause, skip, or cancel anytime with one click',
    '',
    `Claim 20% Off Subscription: ${storeUrl}/#product-refill-duo-8-week`,
    `Or shop with code ${COUPON_CODE}: ${storeUrl}/#catalog`,
    '',
    'With glow,',
    `Golden Ritual (${DEFAULT_SENDER_EMAIL})`,
  ].join('\n');

  const html = renderWelcomeHtml({
    safeName,
    safeShopUrl,
    safeSubscribeUrl,
    logoSrc: `cid:${BRAND_ASSET_FILES.logo.cid}`,
    stickSrc: `cid:${BRAND_ASSET_FILES.stick.cid}`,
    refillSrc: `cid:${BRAND_ASSET_FILES.refill.cid}`,
  });

  const externalHtml = renderWelcomeHtml({
    safeName,
    safeShopUrl,
    safeSubscribeUrl,
    logoSrc: escapeHtml(`${storeUrl}${BRAND_ASSET_FILES.logo.publicUrlPath}`),
    stickSrc: escapeHtml(`${storeUrl}${BRAND_ASSET_FILES.stick.publicUrlPath}`),
    refillSrc: escapeHtml(`${storeUrl}${BRAND_ASSET_FILES.refill.publicUrlPath}`),
  });

  const attachments = getInlineBrandAttachments();

  return { subject, text, html, externalHtml, attachments };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/welcome-email', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    const rawName = typeof body?.name === 'string' ? body.name.trim() : '';
    const rawEmail = typeof body?.email === 'string' ? body.email.trim() : '';
    const rawPhone = typeof body?.phone === 'string' ? body.phone.trim() : '';

    if (rawName.length < 2 || rawName.length > 80) {
      res.status(400).json({ ok: false, error: 'Please provide a valid name.' });
      return;
    }

    const hasHeaderBreak = /[\r\n]/.test(rawEmail) || /[\r\n]/.test(rawName);
    const isValidEmail =
      !hasHeaderBreak &&
      rawEmail.length <= 254 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEmail);

    if (!isValidEmail) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }

    const phoneDigits = rawPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || rawPhone.length > 25) {
      res.status(400).json({ ok: false, error: 'Please provide a valid phone number.' });
      return;
    }

    const clientIp = req.ip || 'unknown';
    const normalizedEmail = rawEmail.toLowerCase();

    if (
      isRateLimited(ipHits, clientIp, MAX_REQUESTS_PER_IP) ||
      isRateLimited(emailHits, normalizedEmail, MAX_REQUESTS_PER_EMAIL)
    ) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes and try again.',
      });
      return;
    }

    const firstName = sanitizeHeaderValue(rawName.split(/\s+/)[0] || rawName);
    const storeUrl = getSafeStoreUrl();
    const { subject, text, html, externalHtml, attachments } = buildWelcomeEmail(firstName, storeUrl);

    try {
      const result = await sendNativeEmail({
        to: normalizedEmail,
        replyTo: DEFAULT_SENDER_EMAIL,
        subject,
        text,
        html,
        externalHtml,
        attachments,
      });

      res.status(200).json({
        ok: true,
        sent: result.sent,
        from: result.from,
        configured: result.provider !== 'unconfigured',
      });
    } catch (err) {
      console.error('Welcome email dispatch error:', err instanceof Error ? err.message : 'unknown');
      res.status(502).json({
        ok: false,
        sent: false,
        error: 'Unable to send the welcome email right now.',
      });
    }
  });

  const distDir = path.resolve(__dirname, 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const publicDir = path.resolve(__dirname, 'public');
  const isDevMode = process.env.NODE_ENV === 'development';

  if (isDevMode || !fs.existsSync(distIndex)) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
      plugins: [
        {
          name: 'disable-hmr-ws-connect',
          enforce: 'post',
          transform(code, id) {
            if (id.includes('vite/dist/client/client.mjs')) {
              return code.replace(
                'transport.connect(createHMRHandler(handleMessage));',
                '/* HMR WebSocket disabled in middleware mode */'
              );
            }
            return null;
          },
        },
      ],
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    if (fs.existsSync(publicDir)) {
      app.use(express.static(publicDir));
    }
    app.get('*', (_req, res) => {
      if (fs.existsSync(distIndex)) {
        res.sendFile(distIndex);
      } else {
        res.status(404).send('App build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
