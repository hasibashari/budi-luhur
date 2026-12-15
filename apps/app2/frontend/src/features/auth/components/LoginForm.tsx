import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import apiClient from '../../../shared/api/client';

export interface LoginFormProps {
  onSwitchTab?: () => void;
  hideHeader?: boolean;
}

export function LoginForm({ hideHeader = false }: LoginFormProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectParam = searchParams.get('redirect');
  const isJustRegistered = searchParams.get('registered') === 'true';
  const isJustVerified = searchParams.get('verified') === 'true';
  const isJustReset = searchParams.get('reset') === 'true';

  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendInfo, setResendInfo] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successRole, setSuccessRole] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMessage('Silakan masukkan email Anda.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setResendInfo(null);

    try {
      const res = await login({
        email,
        password,
      });

      if (res.success && res.redirectTo) {
        const isUserIncomplete = res.user?.role === 'user' && !res.isProfileComplete;
        const target = isUserIncomplete ? '/user/setup' : redirectParam || res.redirectTo;
        const roleLabel = res.user?.role === 'admin' ? 'Administrator' : 'Akseptor / Pengguna';
        setSuccessRole(roleLabel);
        setTimeout(() => {
          navigate(target);
        }, 400);
      } else {
        setErrorMessage(res.error || 'Email atau kata sandi tidak cocok.');
      }
    } catch {
      setErrorMessage('Terjadi kendala sistem. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full'>
      {!hideHeader && (
        <div className='mb-6 text-left'>
          <h1 className='font-display text-2xl sm:text-[28px] font-semibold text-[#182220] tracking-tight mb-1.5'>
            Masuk ke akun Anda
          </h1>
          <p className='text-sm text-[#42524E] leading-relaxed'>
            Lanjutkan pemantauan jadwal pil KB dan catatan harian Anda.
          </p>
        </div>
      )}

      {isJustRegistered && !errorMessage && !successRole && (
        <div className='mb-4 p-3.5 rounded-xl bg-[#E6F2F0] border border-[#D3EAE6] text-[#115E59] text-xs sm:text-sm font-medium flex items-center gap-2.5'>
          <CheckCircle2 size={16} className='text-[#115E59] shrink-0' />
          <span>
            Pendaftaran berhasil! Silakan cek kotak masuk email Anda untuk konfirmasi sebelum masuk.
          </span>
        </div>
      )}

      {isJustVerified && !errorMessage && !successRole && (
        <div className='mb-4 p-3.5 rounded-xl bg-[#E6F2F0] border border-[#D3EAE6] text-[#115E59] text-xs sm:text-sm font-medium flex items-center gap-2.5'>
          <CheckCircle2 size={16} className='text-[#115E59] shrink-0' />
          <span>
            Email berhasil dikonfirmasi! Silakan masuk menggunakan email dan kata sandi Anda.
          </span>
        </div>
      )}

      {isJustReset && !errorMessage && !successRole && (
        <div
          role='status'
          className='mb-4 p-3.5 rounded-xl bg-[#E6F2F0] border border-[#D3EAE6] text-[#115E59] text-xs sm:text-sm font-medium flex items-center gap-2.5'
        >
          <CheckCircle2 size={16} className='text-[#115E59] shrink-0' />
          <span>
            Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru Anda.
          </span>
        </div>
      )}

      {errorMessage && (
        <div className='mb-4 p-3.5 rounded-xl bg-[#FAF0EC] border border-[#F3DBD3] text-[#A85840] text-xs sm:text-sm font-medium flex flex-col gap-2'>
          <div className='flex items-center gap-2.5'>
            <AlertCircle size={16} className='text-[#C26D53] shrink-0' />
            <span>{typeof errorMessage === 'string' ? errorMessage : (errorMessage as any)?.message || JSON.stringify(errorMessage)}</span>
          </div>
          {typeof errorMessage === 'string' &&
            errorMessage.toLowerCase().includes('belum dikonfirmasi') &&
            email.trim() && (
              <div className='pl-6'>
                <button
                  type='button'
                  disabled={resending}
                  onClick={async () => {
                    setResending(true);
                    setResendInfo(null);
                    try {
                      const r = await apiClient.post('/auth/resend-verification', {
                        email: email.trim(),
                      });
                      setResendInfo(r.data?.message || 'Tautan konfirmasi baru telah dikirim.');
                    } catch {
                      setResendInfo('Gagal mengirim ulang email konfirmasi.');
                    } finally {
                      setResending(false);
                    }
                  }}
                  className='text-xs underline font-bold text-[#0D9488] hover:text-[#115E59] disabled:opacity-60'
                >
                  {resending ? 'Mengirim ulang...' : 'Kirim ulang email konfirmasi'}
                </button>
                {resendInfo && (
                  <p className='text-xs text-[#115E59] mt-1 font-medium'>{resendInfo}</p>
                )}
              </div>
            )}
        </div>
      )}

      {successRole && (
        <div className='mb-4 p-3.5 rounded-xl bg-[#E6F2F0] border border-[#D3EAE6] text-[#115E59] text-xs sm:text-sm font-medium flex items-center gap-2.5'>
          <CheckCircle2 size={16} className='text-[#115E59] shrink-0' />
          <span>
            Berhasil masuk sebagai <strong>{successRole}</strong>. Mengalihkan...
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <div>
          <label className='text-xs font-semibold text-[#182220] mb-1.5 block'>
            Alamat Email
          </label>
          <div className='relative flex items-center'>
            <Mail size={16} className='absolute left-3.5 text-[#72827E] pointer-events-none' />
            <input
              type='email'
              placeholder='nama@gmail.com'
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete='email'
              className='w-full bg-white text-sm text-[#182220] rounded-xl border border-[#E6E1D8] pl-10 pr-4 py-3 outline-none focus:border-[#115E59] focus:ring-2 focus:ring-[#115E59]/15 transition-colors placeholder:text-[#A9A295]'
            />
          </div>
        </div>

        <div>
          <div className='flex items-center justify-between mb-1.5'>
            <label className='text-xs font-semibold text-[#182220]'>Kata Sandi</label>
            <Link
              to='/auth/forgot-password'
              className='text-xs text-[#72827E] hover:text-[#115E59] font-medium transition-colors'
            >
              Lupa kata sandi?
            </Link>
          </div>
          <div className='relative flex items-center'>
            <Lock size={16} className='absolute left-3.5 text-[#72827E] pointer-events-none' />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder='Masukkan kata sandi'
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              autoComplete='current-password'
              className='w-full bg-white text-sm text-[#182220] rounded-xl border border-[#E6E1D8] pl-10 pr-11 py-3 outline-none focus:border-[#115E59] focus:ring-2 focus:ring-[#115E59]/15 transition-colors placeholder:text-[#A9A295]'
            />
            <button
              type='button'
              onClick={() => setShowPassword(!showPassword)}
              className='absolute right-3.5 text-[#72827E] hover:text-[#182220] cursor-pointer p-1'
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button
          type='submit'
          disabled={loading}
          className='mt-2 w-full py-3 px-5 bg-[#115E59] hover:bg-[#0F4C47] text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50'
        >
          {loading ? (
            <span>Memproses...</span>
          ) : (
            <>
              <span>Masuk</span>
              <ArrowRight size={15} />
            </>
          )}
        </button>

        <div className='mt-2 text-center'>
          <p className='text-xs sm:text-sm text-[#42524E]'>
            Belum punya akun?{' '}
            <Link
              to='/auth/register'
              className='font-semibold text-[#115E59] hover:text-[#0F4C47] underline decoration-[#D3EAE6] underline-offset-4 transition-colors'
            >
              Daftar sekarang
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
