import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

interface ConsultationRecord {
  referenceCode: string;
  hoTen: string;
  soDienThoai: string;
  nhuCau: string;
  khuVuc: string;
  tinhThanh: string;
  ngayDuKien: string;
  ghiChu: string;
  submittedAt: string;
  emailStatus: 'sent_smtp' | 'sent_resend' | 'sent_formsubmit' | 'needs_activation' | 'queued';
}

const VALID_NEEDS = new Set([
  'Du lịch tự túc',
  'Công tác',
  'Thăm thân',
  'Visa 5 năm / 10 năm',
  'Visa đoàn',
  'Visa nhiều lần',
]);

const DEFAULT_RECIPIENT_EMAIL = 'tatien08102004@gmail.com';
const recentConsultations: ConsultationRecord[] = [];
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

function stripControlChars(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailContent(record: Omit<ConsultationRecord, 'emailStatus'>) {
  const safeName = stripControlChars(record.hoTen);
  const safeNeed = stripControlChars(record.nhuCau);
  const subject = `[Visa5S] Yêu cầu tư vấn mới (${record.referenceCode}) - ${safeName} - ${safeNeed}`;

  const lines = [
    `Mã tiếp nhận: ${record.referenceCode}`,
    `Thời gian gửi: ${record.submittedAt}`,
    `Họ tên: ${record.hoTen}`,
    `Số điện thoại: ${record.soDienThoai}`,
    `Loại visa cần tư vấn: ${record.nhuCau}`,
    `Khu vực nộp hồ sơ: ${record.khuVuc || 'Chưa chọn'}`,
    `Tỉnh/thành cư trú: ${record.tinhThanh || 'Chưa cung cấp'}`,
    `Ngày dự kiến đi: ${record.ngayDuKien || 'Chưa cung cấp'}`,
    `Ghi chú: ${record.ghiChu || 'Không có'}`,
  ];

  const text = lines.join('\n');
  const html = `
    <div style="font-family: Arial, sans-serif; color: #181926; max-width: 600px;">
      <h2 style="color: #27277A; margin-bottom: 12px;">Yêu cầu tư vấn Visa Hàn Quốc mới</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px; border: 1px solid #C7CAE0;"><strong>Mã tiếp nhận</strong></td><td style="padding: 8px; border: 1px solid #C7CAE0;">${escapeHtml(record.referenceCode)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7CAE0;"><strong>Họ tên</strong></td><td style="padding: 8px; border: 1px solid #C7CAE0;">${escapeHtml(record.hoTen)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7CAE0;"><strong>Số điện thoại</strong></td><td style="padding: 8px; border: 1px solid #C7CAE0;">${escapeHtml(record.soDienThoai)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7CAE0;"><strong>Loại visa</strong></td><td style="padding: 8px; border: 1px solid #C7CAE0;">${escapeHtml(record.nhuCau)}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7CAE0;"><strong>Khu vực nộp</strong></td><td style="padding: 8px; border: 1px solid #C7CAE0;">${escapeHtml(record.khuVuc || 'Chưa chọn')}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7CAE0;"><strong>Tỉnh/thành cư trú</strong></td><td style="padding: 8px; border: 1px solid #C7CAE0;">${escapeHtml(record.tinhThanh || 'Chưa cung cấp')}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7CAE0;"><strong>Ngày dự kiến đi</strong></td><td style="padding: 8px; border: 1px solid #C7CAE0;">${escapeHtml(record.ngayDuKien || 'Chưa cung cấp')}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7CAE0;"><strong>Ghi chú</strong></td><td style="padding: 8px; border: 1px solid #C7CAE0;">${escapeHtml(record.ghiChu || 'Không có')}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #C7CAE0;"><strong>Thời gian gửi</strong></td><td style="padding: 8px; border: 1px solid #C7CAE0;">${escapeHtml(record.submittedAt)}</td></tr>
      </table>
    </div>
  `.trim();

  return { subject, text, html };
}

async function dispatchConsultationEmail(
  record: Omit<ConsultationRecord, 'emailStatus'>,
  originHeader?: string,
): Promise<ConsultationRecord['emailStatus']> {
  const recipientEmail =
    process.env.CONSULTATION_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT_EMAIL;
  const { subject, text, html } = buildEmailContent(record);

  // 1. SMTP via Nodemailer when configured in environment secrets
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || '465');
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(smtpPort) ? smtpPort : 465,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Visa5S Tư Vấn" <${smtpUser}>`,
      to: recipientEmail,
      subject,
      text,
      html,
    });
    return 'sent_smtp';
  }

  // 2. Resend API when RESEND_API_KEY is configured
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const resendFrom =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Visa5S <onboarding@resend.dev>';
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: resendFrom,
        to: [recipientEmail],
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (resendRes.ok) {
      return 'sent_resend';
    }
  }

  // 3. FormSubmit email relay fallback to recipient address
  try {
    const referer =
      process.env.APP_URL?.trim() ||
      originHeader ||
      'https://visa5s.com.vn/visa-han-quoc';
    const formSubmitRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: referer,
          Referer: referer,
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          maTiepNhan: record.referenceCode,
          hoTen: record.hoTen,
          soDienThoai: record.soDienThoai,
          loaiVisa: record.nhuCau,
          khuVuc: record.khuVuc || 'Chưa chọn',
          tinhThanh: record.tinhThanh || 'Chưa cung cấp',
          ngayDuKien: record.ngayDuKien || 'Chưa cung cấp',
          ghiChu: record.ghiChu || 'Không có',
        }),
        signal: AbortSignal.timeout(8000),
      },
    );

    if (formSubmitRes.ok) {
      const payload = (await formSubmitRes.json()) as {
        success?: string | boolean;
        message?: string;
      };
      if (payload.success === true || payload.success === 'true') {
        return 'sent_formsubmit';
      }
      if (
        typeof payload.message === 'string' &&
        payload.message.toLowerCase().includes('activation')
      ) {
        return 'needs_activation';
      }
    }
  } catch (err) {
    console.warn('FormSubmit relay unavailable:', err instanceof Error ? err.message : 'unknown');
  }

  return 'queued';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/consultations', async (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Dữ liệu không hợp lệ.' });
      return;
    }

    const hoTen = typeof body.hoTen === 'string' ? body.hoTen.trim() : '';
    const soDienThoai =
      typeof body.soDienThoai === 'string'
        ? body.soDienThoai.replace(/\s+/g, '').trim()
        : '';
    const nhuCau = typeof body.nhuCau === 'string' ? body.nhuCau.trim() : '';
    const khuVuc = typeof body.khuVuc === 'string' ? body.khuVuc.trim() : '';
    const tinhThanh =
      typeof body.tinhThanh === 'string' ? body.tinhThanh.trim() : '';
    const ngayDuKien =
      typeof body.ngayDuKien === 'string' ? body.ngayDuKien.trim() : '';
    const ghiChu = typeof body.ghiChu === 'string' ? body.ghiChu.trim() : '';

    if (!hoTen || hoTen.length > 120) {
      res.status(400).json({ error: 'Vui lòng nhập họ tên hợp lệ.' });
      return;
    }
    if (!/^\d{9,11}$/.test(soDienThoai)) {
      res
        .status(400)
        .json({ error: 'Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số).' });
      return;
    }
    if (!VALID_NEEDS.has(nhuCau)) {
      res.status(400).json({ error: 'Vui lòng chọn nhu cầu visa phù hợp.' });
      return;
    }

    const referenceCode = `V5S-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const baseRecord: Omit<ConsultationRecord, 'emailStatus'> = {
      referenceCode,
      hoTen,
      soDienThoai,
      nhuCau,
      khuVuc: khuVuc.slice(0, 60),
      tinhThanh: tinhThanh.slice(0, 120),
      ngayDuKien: ngayDuKien.slice(0, 20),
      ghiChu: ghiChu.slice(0, 1000),
      submittedAt,
    };

    let emailStatus: ConsultationRecord['emailStatus'] = 'queued';
    try {
      const originHeader =
        typeof req.headers.origin === 'string' ? req.headers.origin : undefined;
      emailStatus = await dispatchConsultationEmail(baseRecord, originHeader);
    } catch (err) {
      console.error(
        'Email dispatch error:',
        err instanceof Error ? err.message : 'unknown',
      );
      emailStatus = 'queued';
    }

    recentConsultations.push({
      ...baseRecord,
      emailStatus,
    });
    if (recentConsultations.length > 500) {
      recentConsultations.shift();
    }

    res.status(201).json({
      ok: true,
      referenceCode,
      submittedAt,
      emailStatus,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Visa5S server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
