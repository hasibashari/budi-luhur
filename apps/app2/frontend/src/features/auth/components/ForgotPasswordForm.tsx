import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export interface ForgotPasswordFormProps {
  hideHeader?: boolean;
}

interface PasswordStrength {
  score: 0 | 1 | 2 | 3;
  label: string;
  colorClass: string;
  textColorClass: string;
}

function getPasswordStrength(pwd: string): PasswordStrength {
  if (!pwd) {
    return { score: 0, label: '', colorClass: '', textColorClass: '' };
  }

  let points = 0;
  if (pwd.length >= 6) points += 1;
  if (pwd.length >= 8) points += 1;
  if (/[0-9]/.test(pwd) && /[a-zA-Z]/.test(pwd)) points += 1;
  if (/[^a-zA-Z0-9]/.test(pwd) || (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd) && /[0-9]/.test(pwd))) {
    points += 1;
  }

  if (points <= 1) {
    return {
      score: 1,
      label: 'Lemah',
      colorClass: 'bg-rose-500',
      textColorClass: 'text-rose-600',
    };
  }
  if (points === 2 || points === 3) {
    return {
      score: 2,
      label: 'Sedang',
      colorClass: 'bg-amber-500',
      textColorClass: 'text-amber-600',
    };
  }
  return {
    score: 3,
    label: 'Kuat',
    colorClass: 'bg-emerald-500',
    textColorClass: 'text-emerald-600',
  };
}

export function ForgotPasswordForm({ hideHeader = false }: ForgotPasswordFormProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { verifyResetEmail, resetPassword } = useAuth();

  // Multi-step flow: 1 = Email check, 2 = Set new password
  const [step, setStep] = useState<1 | 2>(1);

  // Form states
  const [email, setEmail] = useState('');
  const [resetToken, setResetToken] = useState('');

  useEffect(() => {
    const tokenFromUrl = searchParams.get('token');
    if (tokenFromUrl) {
      setResetToken(tokenFromUrl);
      setStep(2);
    }
  }, [searchParams]);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Status & feedback states
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const passwordStrength = getPasswordStrength(newPassword);
  const isConfirmTouched = confirmPassword.length > 0;
  const isPasswordMismatch = isConfirmTouched && newPassword !== confirmPassword;

  // Step 1: Verifikasi apakah email terdaftar di database
  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setErrorMessage('Silakan masukkan alamat email yang terdaftar.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMessage('Format alamat email tidak valid (contoh: nama@gmail.com).');
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await verifyResetEmail(cleanEmail);
      if (res.success) {
        if (res.resetToken) {
          setResetToken(res.resetToken);
          setStep(2);
        } else {
          setSuccessMessage(
            res.message ||
              'Jika email terdaftar dalam sistem, tautan pemulihan kata sandi telah dikirim ke email Anda. Silakan periksa inbox atau folder spam.',
          );
        }
      } else {
        setErrorMessage(res.error || 'Gagal memproses permintaan pemulihan kata sandi.');
      }
    } catch {
      setErrorMessage('Terjadi kendala saat mengirim email pemulihan. Silakan coba kembali.');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Validasi dan simpan kata sandi baru
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPassword) {
      setErrorMessage('Silakan masukkan kata sandi baru Anda.');
      return;
    }

    if (newPassword.length < 6) {
      setErrorMessage('Kata sandi baru minimal harus terdiri dari 6 karakter.');
      return;
    }

    if (!confirmPassword) {
      setErrorMessage('Silakan konfirmasi kata sandi baru Anda.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('Konfirmasi kata sandi tidak cocok dengan kata sandi baru.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await resetPassword({
        resetToken,
        newPassword,
        confirmPassword,
      });

      if (res.success) {
        setSuccessMessage('Kata sandi berhasil diubah! Mengalihkan ke halaman masuk...');
        setTimeout(() => {
          navigate('/auth/login?reset=true');
        }, 1200);
      } else {
        setErrorMessage(
          res.error || 'Gagal mengubah kata sandi. Sesi pemulihan mungkin telah kedaluwarsa.',
        );
      }
    } catch {
      setErrorMessage('Terjadi kendala sistem. Silakan ulangi langkah pemulihan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full'>
      {!hideHeader && (
        <div className='mb-6 text-left'>
          <h1 className='font-display text-2xl sm:text-[28px] font-semibold text-[#182220] tracking-tight mb-1.5'>
            {step === 1 ? 'Lupa Kata Sandi?' : 'Buat Kata Sandi Baru'}
          </h1>
          <p className='text-sm text-[#42524E] leading-relaxed'>
            {step === 1
              ? 'Masukkan alamat email yang terdaftar untuk memulihkan akses akun Pilluna Anda.'
              : 'Tentukan kata sandi baru yang aman untuk akun Pilluna Anda.'}
          </p>
        </div>
      )}

      {/* Pesan Kesalahan */}
      {errorMessage && (
        <div
          role='alert'
          className='mb-4 p-3.5 rounded-xl bg-[#FAF0EC] border border-[#F3DBD3] text-[#A85840] text-xs sm:text-sm font-medium flex items-center gap-2.5'
        >
          <AlertCircle size={16} className='text-[#C26D53] shrink-0' />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Pesan Sukses */}
      {successMessage && (
        <div
          role='status'
          className='mb-4 p-3.5 rounded-xl bg-[#E6F2F0] border border-[#D3EAE6] text-[#115E59] text-xs sm:text-sm font-medium flex items-center gap-2.5'
        >
          <CheckCircle2 size={16} className='text-[#115E59] shrink-0' />
          <span>{successMessage}</span>
        </div>
      )}

      {/* LANGKAH 1: Pengecekan Alamat Email */}
      {step === 1 && (
        <form onSubmit={handleVerifyEmail} noValidate className='flex flex-col gap-4'>
          <div>
            <label
              htmlFor='forgot-email'
              className='text-xs font-semibold text-[#182220] mb-1.5 block'
            >
              Alamat Email Terdaftar
            </label>
            <div className='relative flex items-center'>
              <Mail size={16} className='absolute left-3.5 text-[#72827E] pointer-events-none' />
              <input
                id='forgot-email'
                type='email'
                inputMode='email'
                autoComplete='email'
                autoFocus
                placeholder='nama@gmail.com'
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className='w-full min-h-[44px] bg-white text-base sm:text-sm text-[#182220] rounded-xl border border-[#E6E1D8] pl-10 pr-4 py-2.5 outline-none focus:border-[#115E59] focus:ring-2 focus:ring-[#115E59]/15 transition-colors placeholder:text-[#A9A295]'
              />
            </div>
            <p className='text-[11px] text-[#72827E] mt-1.5'>
              Pastikan alamat email sesuai dengan yang digunakan saat mendaftar.
            </p>
          </div>

          <button
            type='submit'
            disabled={loading}
            className='mt-1 w-full min-h-[44px] py-3 px-5 bg-[#115E59] hover:bg-[#0F4C47] text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50'
          >
            {loading ? (
              <span>Memeriksa Email...</span>
            ) : (
              <>
                <span>Periksa &amp; Lanjutkan</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>

          <div className='mt-2 text-center'>
            <Link
              to='/auth/login'
              className='inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#115E59] hover:text-[#0F4C47] transition-colors cursor-pointer py-1'
            >
              <ArrowLeft size={14} />
              <span>Kembali ke Halaman Masuk</span>
            </Link>
          </div>
        </form>
      )}

      {/* LANGKAH 2: Form Ganti Kata Sandi */}
      {step === 2 && (
        <form onSubmit={handleResetPassword} noValidate className='flex flex-col gap-4'>
          {/* Badge Konfirmasi Email Terverifikasi */}
          <div className='p-3 rounded-xl bg-white border border-[#E6E1D8] flex items-center justify-between text-xs text-[#182220]'>
            <div className='flex items-center gap-2 overflow-hidden'>
              <ShieldCheck size={15} className='text-[#115E59] shrink-0' />
              <span className='truncate font-medium text-[#72827E]'>
                Email:{' '}
                <strong className='text-[#182220] font-semibold'>{email.trim().toLowerCase()}</strong>
              </span>
            </div>
            <button
              type='button'
              onClick={() => {
                setStep(1);
                setResetToken('');
                setErrorMessage(null);
              }}
              className='text-xs text-[#115E59] hover:underline font-semibold shrink-0 ml-2 cursor-pointer py-1'
            >
              Ganti Email
            </button>
          </div>

          {/* Kata Sandi Baru */}
          <div>
            <label
              htmlFor='reset-new-password'
              className='text-xs font-semibold text-[#182220] mb-1.5 block'
            >
              Kata Sandi Baru
            </label>
            <div className='relative flex items-center'>
              <Lock size={16} className='absolute left-3.5 text-[#72827E] pointer-events-none' />
              <input
                id='reset-new-password'
                type={showNewPassword ? 'text' : 'password'}
                placeholder='Minimal 6 karakter'
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
                autoComplete='new-password'
                className='w-full min-h-[44px] bg-white text-base sm:text-sm text-[#182220] rounded-xl border border-[#E6E1D8] pl-10 pr-11 py-2.5 outline-none focus:border-[#115E59] focus:ring-2 focus:ring-[#115E59]/15 transition-colors placeholder:text-[#A9A295]'
              />
              <button
                type='button'
                onClick={() => setShowNewPassword(!showNewPassword)}
                className='absolute right-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#72827E] hover:text-[#182220] cursor-pointer p-1'
                aria-label={showNewPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
              >
                {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Indikator Kekuatan Sandi */}
            {newPassword.length > 0 && (
              <div className='mt-2 px-0.5'>
                <div className='flex items-center justify-between text-[11px] mb-1'>
                  <span className='text-[#72827E]'>Kekuatan kata sandi</span>
                  <span className={`font-semibold ${passwordStrength.textColorClass}`}>
                    {passwordStrength.label}
                  </span>
                </div>
                <div className='h-1 w-full bg-[#E6E1D8] rounded-full overflow-hidden flex gap-1'>
                  <div
                    className={`h-full flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength.score >= 1 ? passwordStrength.colorClass : 'bg-[#E6E1D8]'
                    }`}
                  />
                  <div
                    className={`h-full flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength.score >= 2 ? passwordStrength.colorClass : 'bg-[#E6E1D8]'
                    }`}
                  />
                  <div
                    className={`h-full flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength.score >= 3 ? passwordStrength.colorClass : 'bg-[#E6E1D8]'
                    }`}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Konfirmasi Kata Sandi Baru */}
          <div>
            <label
              htmlFor='reset-confirm-password'
              className='text-xs font-semibold text-[#182220] mb-1.5 block'
            >
              Konfirmasi Kata Sandi Baru
            </label>
            <div className='relative flex items-center'>
              <Lock size={16} className='absolute left-3.5 text-[#72827E] pointer-events-none' />
              <input
                id='reset-confirm-password'
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder='Ulangi kata sandi baru'
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
                autoComplete='new-password'
                className={`w-full min-h-[44px] bg-white text-base sm:text-sm text-[#182220] rounded-xl border pl-10 pr-11 py-2.5 outline-none transition-colors placeholder:text-[#A9A295] ${
                  isPasswordMismatch
                    ? 'border-[#C26D53] focus:border-[#C26D53] focus:ring-2 focus:ring-[#C26D53]/15'
                    : 'border-[#E6E1D8] focus:border-[#115E59] focus:ring-2 focus:ring-[#115E59]/15'
                }`}
              />
              <button
                type='button'
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className='absolute right-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#72827E] hover:text-[#182220] cursor-pointer p-1'
                aria-label={showConfirmPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {isPasswordMismatch && (
              <p className='text-[11px] text-[#C26D53] mt-1.5 font-medium'>
                Konfirmasi kata sandi tidak cocok.
              </p>
            )}
          </div>

          {/* Tombol Simpan Perubahan */}
          <button
            type='submit'
            disabled={loading || Boolean(successMessage)}
            className='mt-1 w-full min-h-[44px] py-3 px-5 bg-[#115E59] hover:bg-[#0F4C47] text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50'
          >
            {loading ? (
              <span>Menyimpan Perubahan...</span>
            ) : (
              <>
                <span>Simpan Perubahan</span>
                <CheckCircle2 size={15} />
              </>
            )}
          </button>

          {/* Link Batal */}
          <div className='mt-1 text-center'>
            <button
              type='button'
              onClick={() => {
                setStep(1);
                setResetToken('');
                setErrorMessage(null);
              }}
              className='text-xs text-[#72827E] hover:text-[#182220] font-medium transition-colors cursor-pointer py-1'
            >
              Batal dan ganti email
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ForgotPasswordForm;

