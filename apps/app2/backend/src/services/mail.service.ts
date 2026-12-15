import nodemailer from 'nodemailer';
import { config } from '../config/env.js';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class MailService {
  static isConfigured(): boolean {
    return Boolean(config.smtpHost && config.smtpUser && config.smtpPass);
  }

  private static createTransporter() {
    return nodemailer.createTransport({
      host: config.smtpHost,
      port: config.smtpPort,
      secure: config.smtpSecure,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass,
      },
    });
  }

  static async sendVerificationEmail(to: string, name: string, verifyUrl: string): Promise<void> {
    if (!MailService.isConfigured()) {
      if (config.nodeEnv === 'production') {
        throw new Error('Layanan SMTP belum dikonfigurasi untuk mengirim email konfirmasi.');
      }
      console.info(`[DEV MAIL - Pilluna] Tautan konfirmasi email untuk ${to}: ${verifyUrl}`);
      return;
    }

    const transporter = MailService.createTransporter();
    const safeName = escapeHtml(name || 'Pengguna');

    await transporter.sendMail({
      from: `"Pilluna — STIKes Budi Luhur" <${config.mailFrom}>`,
      to,
      subject: 'Konfirmasi Email Pendaftaran Akun Pilluna',
      text: `Halo ${name || 'Pengguna'},\n\nTerima kasih telah mendaftar di Pilluna.\nSilakan konfirmasi alamat email Anda dalam 24 jam dengan mengklik tautan berikut:\n${verifyUrl}\n\nJika Anda tidak merasa mendaftar, abaikan email ini.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1e293b;">
          <h2 style="color: #0d9488;">Konfirmasi Email Pendaftaran Pilluna</h2>
          <p>Halo <strong>${safeName}</strong>,</p>
          <p>Terima kasih telah mendaftar di Pilluna. Untuk mengaktifkan akun Anda agar bisa masuk, silakan konfirmasi email Anda melalui tombol di bawah ini (berlaku <strong>24 jam</strong>):</p>
          <p style="margin: 24px 0;">
            <a href="${verifyUrl}" style="background-color: #0d9488; color: #ffffff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: bold;">Konfirmasi Email Saya</a>
          </p>
          <p style="font-size: 13px; color: #64748b;">Jika tombol tidak berfungsi, salin tautan berikut ke browser Anda:<br/>${escapeHtml(verifyUrl)}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="font-size: 12px; color: #94a3b8;">Jika Anda tidak merasa mendaftar akun ini, silakan abaikan email ini.</p>
        </div>
      `,
    });
  }

  static async sendPasswordResetEmail(to: string, name: string, resetUrl: string): Promise<void> {
    if (!MailService.isConfigured()) {
      if (config.nodeEnv === 'production') {
        throw new Error('Layanan SMTP belum dikonfigurasi untuk mengirim email pemulihan.');
      }
      console.info(`[DEV MAIL - Pilluna] Tautan reset kata sandi untuk ${to}: ${resetUrl}`);
      return;
    }

    const transporter = MailService.createTransporter();

    const safeName = escapeHtml(name || 'Pengguna');

    await transporter.sendMail({
      from: `"Pilluna — STIKes Budi Luhur" <${config.mailFrom}>`,
      to,
      subject: 'Pemulihan Kata Sandi Akun Pilluna',
      text: `Halo ${name || 'Pengguna'},\n\nKami menerima permintaan untuk mengatur ulang kata sandi akun Pilluna Anda.\nKlik tautan berikut dalam 15 menit:\n${resetUrl}\n\nJika Anda tidak merasa meminta pemulihan ini, abaikan email ini.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1e293b;">
          <h2 style="color: #0d9488;">Pemulihan Kata Sandi Pilluna</h2>
          <p>Halo <strong>${safeName}</strong>,</p>
          <p>Kami menerima permintaan untuk mengatur ulang kata sandi akun Anda. Tautan ini berlaku selama <strong>15 menit</strong> dan hanya dapat digunakan satu kali:</p>
          <p style="margin: 24px 0;">
            <a href="${resetUrl}" style="background-color: #0d9488; color: #ffffff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: bold;">Atur Ulang Kata Sandi</a>
          </p>
          <p style="font-size: 13px; color: #64748b;">Jika tombol tidak berfungsi, salin tautan berikut ke browser Anda:<br/>${escapeHtml(resetUrl)}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="font-size: 12px; color: #94a3b8;">Jika Anda tidak meminta pemulihan ini, silakan abaikan email ini.</p>
        </div>
      `,
    });
  }
}

