import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Loader2, MailCheck, ArrowRight } from 'lucide-react';
import apiClient from '../../../shared/api/client';
import { AuthCardLayout } from '../components/AuthCardLayout';
import { GuestGuard } from '../components/GuestGuard';

export function VerifyEmailView() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    token ? 'loading' : 'error',
  );
  const [message, setMessage] = useState<string>(
    token ? 'Sedang memverifikasi alamat email Anda...' : 'Token konfirmasi email tidak ditemukan.',
  );

  const [resendEmail, setResendEmail] = useState('');
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    let cancelled = false;
    apiClient
      .post('/auth/verify-email', { token })
      .then(res => {
        if (cancelled) return;
        setStatus('success');
        setMessage(
          res.data?.message || 'Email berhasil dikonfirmasi! Silakan masuk ke akun Anda.',
        );
      })
      .catch(err => {
        if (cancelled) return;
        setStatus('error');
        setMessage(
          err?.response?.data?.error ||
            'Tautan konfirmasi email tidak valid atau telah kedaluwarsa.',
        );
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resendEmail.trim()) return;
    setResending(true);
    setResendMessage(null);
    try {
      const res = await apiClient.post('/auth/resend-verification', {
        email: resendEmail.trim(),
      });
      setResendMessage(
        res.data?.message ||
          'Jika email terdaftar dan belum dikonfirmasi, tautan baru telah dikirim.',
      );
    } catch (err: any) {
      setResendMessage(
        err?.response?.data?.error || 'Gagal mengirim ulang email konfirmasi.',
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <GuestGuard>
      <AuthCardLayout>
        <div className='w-full py-2 text-center'>
          {status === 'loading' && (
            <div className='flex flex-col items-center gap-3 py-8'>
              <Loader2 className='w-10 h-10 animate-spin text-[#aa294d]' />
              <h2 className='text-lg font-bold text-[#1E1F24]'>Konfirmasi Email</h2>
              <p className='text-sm text-[#525866]'>{message}</p>
            </div>
          )}

          {status === 'success' && (
            <div className='flex flex-col items-center gap-4 py-4'>
              <div className='w-14 h-14 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center'>
                <CheckCircle2 className='w-8 h-8 text-[#0D9488]' />
              </div>
              <div>
                <h2 className='text-xl font-bold text-[#1E1F24] mb-1'>Email Terkonfirmasi!</h2>
                <p className='text-sm text-[#525866]'>{message}</p>
              </div>
              <Link
                to='/auth/login?verified=true'
                className='w-full mt-2 py-3 px-5 rounded-xl bg-[#aa294d] hover:bg-[#8e2140] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors'
              >
                <span>Masuk ke Akun</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          )}

          {status === 'error' && (
            <div className='flex flex-col items-center gap-4 py-4'>
              <div className='w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center'>
                <AlertCircle className='w-8 h-8 text-rose-600' />
              </div>
              <div>
                <h2 className='text-xl font-bold text-[#1E1F24] mb-1'>Konfirmasi Gagal</h2>
                <p className='text-sm text-[#525866]'>{message}</p>
              </div>

              <form onSubmit={handleResend} className='w-full mt-2 space-y-2.5 text-left'>
                <label className='block text-xs font-semibold text-[#525866]'>
                  Kirim ulang tautan konfirmasi ke email Anda:
                </label>
                <div className='flex gap-2'>
                  <input
                    type='email'
                    required
                    value={resendEmail}
                    onChange={e => setResendEmail(e.target.value)}
                    placeholder='nama@gmail.com'
                    className='flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#aa294d]'
                  />
                  <button
                    type='submit'
                    disabled={resending}
                    className='px-4 py-2.5 rounded-xl bg-[#aa294d] hover:bg-[#8e2140] text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-60'
                  >
                    <MailCheck size={15} />
                    <span>{resending ? 'Mengirim...' : 'Kirim Ulang'}</span>
                  </button>
                </div>
                {resendMessage && (
                  <p className='text-xs text-teal-700 font-medium'>{resendMessage}</p>
                )}
              </form>

              <Link
                to='/auth/login'
                className='text-xs font-semibold text-[#aa294d] hover:underline mt-2'
              >
                Kembali ke halaman Masuk
              </Link>
            </div>
          )}
        </div>
      </AuthCardLayout>
    </GuestGuard>
  );
}

export default VerifyEmailView;
