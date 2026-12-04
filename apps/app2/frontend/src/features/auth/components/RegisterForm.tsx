import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export interface RegisterFormProps {
  onSwitchTab?: () => void;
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
    colorClass: 'bg-[#0D9488]',
    textColorClass: 'text-[#0D9488]',
  };
}

export function RegisterForm({ onSwitchTab, hideHeader = false }: RegisterFormProps) {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const passwordStrength = getPasswordStrength(password);
  const isConfirmTouched = confirmPassword.length > 0;
  const isPasswordMatch = isConfirmTouched && password.length > 0 && password === confirmPassword;
  const isPasswordMismatch = isConfirmTouched && password !== confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrorMessage('Silakan masukkan nama lengkap Anda.');
      return;
    }

    if (!email.trim()) {
      setErrorMessage('Silakan masukkan alamat email Anda.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Format alamat email tidak valid (contoh: nama@gmail.com).');
      return;
    }

    if (!password || password.length < 6) {
      setErrorMessage('Kata sandi harus minimal 6 karakter.');
      return;
    }

    if (!confirmPassword) {
      setErrorMessage('Silakan masukkan konfirmasi kata sandi.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Konfirmasi kata sandi tidak cocok dengan kata sandi.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await register({
        name: name.trim(),
        email: email.trim(),
        password,
        gender: 'Perempuan',
      });

      if (res.success) {
        if (res.user && res.redirectTo) {
          setSuccessMessage('Akun Anda aktif. Mengarahkan ke pengaturan awal...');
          setTimeout(() => {
            navigate(res.redirectTo || '/user/setup', { replace: true });
          }, 500);
        } else {
          setSuccessMessage(
            res.message ||
              'Pendaftaran berhasil! Akun Anda siap digunakan. Mengalihkan ke halaman Masuk...',
          );
          setTimeout(() => {
            if (onSwitchTab) {
              onSwitchTab();
            } else {
              navigate('/auth/login?registered=true');
            }
          }, 1200);
        }
      } else {
        setErrorMessage(res.error || 'Gagal mendaftarkan akun. Silakan coba lagi.');
      }
    } catch {
      setErrorMessage('Terjadi kendala sistem saat pendaftaran. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full'>
      {!hideHeader && (
        <div className='mb-6 text-left'>
          <h1 className='font-display text-2xl sm:text-[28px] font-semibold text-[#182220] tracking-tight mb-1.5'>
            Buat akun Pilluna
          </h1>
          <p className='text-sm text-[#42524E] leading-relaxed'>
            Daftar sekali untuk mulai mencatat jadwal pil KB Anda — langsung aktif tanpa menunggu persetujuan.
          </p>
        </div>
      )}

      {errorMessage && (
        <div className='mb-4 p-3.5 rounded-xl bg-[#FAF0EC] border border-[#F3DBD3] text-[#A85840] text-xs sm:text-sm font-medium flex items-center gap-2.5'>
          <AlertCircle size={16} className='text-[#C26D53] shrink-0' />
          <span>
            {typeof errorMessage === 'string'
              ? errorMessage
              : (errorMessage as any)?.message || JSON.stringify(errorMessage)}
          </span>
        </div>
      )}

      {successMessage && (
        <div className='mb-4 p-4 rounded-xl bg-[#E6F2F0] border border-[#D3EAE6] text-[#115E59] text-xs sm:text-sm font-medium flex flex-col gap-2'>
          <div className='flex items-center gap-2 font-semibold text-[#115E59] text-sm'>
            <CheckCircle2 size={18} className='text-[#115E59] shrink-0' />
            <span>Akun Aktif</span>
          </div>
          <p className='text-[#182220] leading-relaxed'>{successMessage}</p>
        </div>
      )}

      {!successMessage && (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-3.5'>
          <div>
            <label className='text-xs font-semibold text-[#182220] mb-1.5 block'>Nama Lengkap</label>
            <div className='relative flex items-center'>
              <User size={16} className='absolute left-3.5 text-[#72827E] pointer-events-none' />
              <input
                type='text'
                placeholder='Anisa Rahmawati'
                value={name}
                onChange={e => setName(e.target.value)}
                required
                autoComplete='name'
                className='w-full bg-white text-sm text-[#182220] rounded-xl border border-[#E6E1D8] pl-10 pr-4 py-2.5 outline-none focus:border-[#115E59] focus:ring-2 focus:ring-[#115E59]/15 transition-colors placeholder:text-[#A9A295]'
              />
            </div>
          </div>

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
                className='w-full bg-white text-sm text-[#182220] rounded-xl border border-[#E6E1D8] pl-10 pr-4 py-2.5 outline-none focus:border-[#115E59] focus:ring-2 focus:ring-[#115E59]/15 transition-colors placeholder:text-[#A9A295]'
              />
            </div>
          </div>

          <div>
            <label className='text-xs font-semibold text-[#182220] mb-1.5 block'>
              Kata Sandi (minimal 6 karakter)
            </label>
            <div className='relative flex items-center'>
              <Lock size={16} className='absolute left-3.5 text-[#72827E] pointer-events-none' />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder='Buat kata sandi'
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete='new-password'
                className='w-full bg-white text-sm text-[#182220] rounded-xl border border-[#E6E1D8] pl-10 pr-11 py-2.5 outline-none focus:border-[#115E59] focus:ring-2 focus:ring-[#115E59]/15 transition-colors placeholder:text-[#A9A295]'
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

            {password.length > 0 && (
              <div className='mt-2 px-0.5 flex flex-col gap-1.5'>
                <div className='flex items-center justify-between text-[11px]'>
                  <span className='text-[#72827E] font-medium'>Kekuatan sandi:</span>
                  <span className={`font-semibold ${passwordStrength.textColorClass}`}>
                    {passwordStrength.label}
                  </span>
                </div>
                <div className='flex items-center gap-1.5 w-full'>
                  <div
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength.score >= 1 ? passwordStrength.colorClass : 'bg-[#E6E1D8]'
                    }`}
                  />
                  <div
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength.score >= 2 ? passwordStrength.colorClass : 'bg-[#E6E1D8]'
                    }`}
                  />
                  <div
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength.score >= 3 ? passwordStrength.colorClass : 'bg-[#E6E1D8]'
                    }`}
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <label className='text-xs font-semibold text-[#182220] mb-1.5 block'>
              Konfirmasi Kata Sandi
            </label>
            <div className='relative flex items-center'>
              <Lock
                size={16}
                className={`absolute left-3.5 pointer-events-none ${
                  isPasswordMatch
                    ? 'text-[#115E59]'
                    : isPasswordMismatch
                      ? 'text-[#C26D53]'
                      : 'text-[#72827E]'
                }`}
              />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder='Ulangi kata sandi'
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
                autoComplete='new-password'
                className={`w-full bg-white text-sm text-[#182220] rounded-xl border pl-10 pr-11 py-2.5 outline-none transition-colors placeholder:text-[#A9A295] ${
                  isPasswordMatch
                    ? 'border-[#115E59] focus:border-[#115E59] ring-2 ring-[#115E59]/15'
                    : isPasswordMismatch
                      ? 'border-[#C26D53] focus:border-[#C26D53] ring-2 ring-[#C26D53]/15'
                      : 'border-[#E6E1D8] focus:border-[#115E59] focus:ring-2 focus:ring-[#115E59]/15'
                }`}
              />
              <button
                type='button'
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className='absolute right-3.5 text-[#72827E] hover:text-[#182220] cursor-pointer p-1'
                aria-label={
                  showConfirmPassword
                    ? 'Sembunyikan konfirmasi kata sandi'
                    : 'Tampilkan konfirmasi kata sandi'
                }
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {isPasswordMatch && (
              <div className='flex items-center gap-1.5 mt-1.5 px-0.5 text-[11px] font-medium text-[#115E59]'>
                <CheckCircle2 size={13} className='text-[#115E59] shrink-0' />
                <span>Kata sandi cocok</span>
              </div>
            )}

            {isPasswordMismatch && (
              <div className='flex items-center gap-1.5 mt-1.5 px-0.5 text-[11px] font-medium text-[#C26D53]'>
                <AlertCircle size={13} className='text-[#C26D53] shrink-0' />
                <span>Kata sandi belum cocok</span>
              </div>
            )}
          </div>

          <button
            type='submit'
            disabled={loading}
            className='mt-2 w-full py-3 px-5 bg-[#115E59] hover:bg-[#0F4C47] text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50'
          >
            {loading ? (
              <span>Mendaftarkan...</span>
            ) : (
              <>
                <span>Buat Akun & Masuk</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>

          <div className='mt-2 text-center'>
            {onSwitchTab ? (
              <button
                type='button'
                onClick={onSwitchTab}
                className='text-xs sm:text-sm text-[#42524E] hover:text-[#115E59] font-medium transition-colors cursor-pointer bg-transparent border-none p-0'
              >
                Sudah punya akun? <span className='font-semibold text-[#115E59]'>Masuk</span>
              </button>
            ) : (
              <p className='text-xs sm:text-sm text-[#42524E]'>
                Sudah punya akun?{' '}
                <Link
                  to='/auth/login'
                  className='font-semibold text-[#115E59] hover:text-[#0F4C47] underline decoration-[#D3EAE6] underline-offset-4 transition-colors'
                >
                  Masuk
                </Link>
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

export default RegisterForm;
