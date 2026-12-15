import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from backend root folder with override
dotenv.config({ path: path.resolve(__dirname, '../../.env'), override: true });
dotenv.config({ override: true });

export const config = {
  port: parseInt(process.env.PORT || '4001', 10),
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  databaseUrl: process.env.APP1_DATABASE_URL || process.env.DATABASE_URL || '',
  jwtSecret: process.env.APP1_JWT_SECRET || process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  get geminiApiKey(): string {
    return (process.env.APP1_GEMINI_API_KEY || process.env.GEMINI_API_KEY || process.env.GEMINI_API || '').trim();
  },
  get geminiModel(): string {
    return (process.env.APP1_GEMINI_MODEL || process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim();
  },
  nodeEnv: process.env.NODE_ENV || 'development',
  appPublicUrl: (process.env.APP1_PUBLIC_URL || process.env.APP_PUBLIC_URL || 'http://localhost:5173').replace(/\/+$/, ''),
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: parseInt(process.env.SMTP_PORT || '587', 10),
  smtpSecure: process.env.SMTP_SECURE === 'true',
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  mailFrom: process.env.MAIL_FROM || process.env.SMTP_USER || 'no-reply@budiluhur.ac.id',
  vapidSubject: process.env.VAPID_SUBJECT || '',
  vapidPublicKey: process.env.VAPID_PUBLIC_KEY || '',
  vapidPrivateKey: process.env.VAPID_PRIVATE_KEY || '',
};

export function validateGeminiModel(modelName?: string): { valid: boolean; model: string; error?: string } {
  const chosenModel = (modelName !== undefined ? modelName : config.geminiModel).trim();
  if (!chosenModel) {
    return {
      valid: false,
      model: '',
      error: 'Konfigurasi GEMINI_MODEL tidak boleh kosong. Tentukan nama model AI di file .env (contoh: GEMINI_MODEL=gemini-2.5-flash).',
    };
  }

  const modelRegex = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;
  if (!modelRegex.test(chosenModel)) {
    return {
      valid: false,
      model: chosenModel,
      error: `Format nama model AI "${chosenModel}" tidak valid. Format yang diizinkan hanya alfanumerik, titik (.), strip (-), dan garis bawah (_).`,
    };
  }

  return {
    valid: true,
    model: chosenModel,
  };
}

if (!config.databaseUrl) {
  console.warn('⚠️ WARNING: DATABASE_URL is not set in environment variables');
}

if (config.nodeEnv === 'production' && config.jwtSecret.length < 32) {
  throw new Error('APP1_JWT_SECRET or JWT_SECRET must be set to at least 32 characters in production');
}
