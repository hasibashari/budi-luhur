import type { ReactNode } from 'react';
import { ShieldCheck, ArrowLeft, Pill, Check } from 'lucide-react';

export interface AuthCardLayoutProps {
  children: ReactNode;
}

const PREVIEW_DAYS = Array.from({ length: 14 }, (_, i) => ({
  day: i + 1,
  taken: i < 10,
  today: i === 10,
}));

export function AuthCardLayout({ children }: AuthCardLayoutProps) {
  return (
    <div className='min-h-screen w-full flex bg-[#FAF8F5] relative overflow-x-hidden'>
      {/* Top Left Home Navigation */}
      <div className='absolute top-5 sm:top-7 left-5 sm:left-8 z-20 flex items-center gap-2'>
        <a
          href={import.meta.env.VITE_PORTAL_URL || '/'}
          className='inline-flex items-center gap-1.5 text-xs font-semibold text-[#42524E] hover:text-[#182220] transition-colors bg-white/90 hover:bg-white px-3.5 py-1.5 rounded-full border border-[#E6E1D8]'
        >
          <ArrowLeft size={14} />
          <span>Beranda</span>
        </a>
      </div>

      {/* SISI KIRI: Form Area */}
      <div className='w-full md:w-[54%] lg:w-[52%] min-h-screen flex flex-col justify-center items-center px-6 sm:px-10 lg:px-16 py-20 relative z-10 box-border'>
        <div className='w-full max-w-[420px] my-auto'>
          <div className='flex items-center gap-2.5 mb-8'>
            <div className='w-9 h-9 rounded-xl bg-[#115E59] text-white flex items-center justify-center'>
              <Pill size={18} className='rotate-45' />
            </div>
            <div>
              <span className='font-display text-lg font-semibold text-[#182220] tracking-tight block leading-none'>
                Pilluna
              </span>
              <span className='text-[11px] font-medium text-[#72827E]'>
                Pendamping Minum Pil KB
              </span>
            </div>
          </div>

          {children}

          <div className='flex items-center gap-2 mt-8 pt-6 border-t border-[#E6E1D8] text-[#72827E]'>
            <ShieldCheck size={15} className='text-[#115E59] shrink-0' />
            <span className='text-xs'>
              Data kesehatan Anda tersimpan aman dan bersifat pribadi.
            </span>
          </div>
        </div>
      </div>

      {/* SISI KANAN: Botanical Editorial Panel (Desktop & Tablet >= md) */}
      <div className='hidden md:flex md:w-[46%] lg:w-[48%] min-h-screen relative bg-[#115E59] text-white overflow-hidden flex-col justify-between p-10 lg:p-14'>
        {/* Subtle geometric arcs */}
        <div className='absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full border border-white/10 pointer-events-none' />
        <div className='absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none' />

        <div className='relative z-10'>
          <span className='inline-block text-xs font-medium text-[#D3EAE6] tracking-wide'>
            Ritual Harian Kontrasepsi & SADARI
          </span>
        </div>

        {/* Tactile Blister Ritual Preview */}
        <div className='relative z-10 my-auto max-w-sm'>
          <h2 className='font-display text-3xl lg:text-4xl font-semibold leading-[1.18] tracking-tight text-white mb-4'>
            Satu tablet setiap hari, di jam yang sama.
          </h2>
          <p className='text-sm text-[#D3EAE6] leading-relaxed mb-8'>
            Catat konsumsi pil KB, atur pengingat harian sesuai jadwal Anda, dan pantau kesehatan
            payudara dengan panduan SADARI bulanan.
          </p>

          <div className='p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15'>
            <div className='flex items-center justify-between mb-4'>
              <div>
                <span className='text-xs font-semibold text-white block'>
                  Blister Siklus Aktif
                </span>
                <span className='text-[11px] text-[#D3EAE6]'>
                  Jadwal rutin pukul 20:00 WIB
                </span>
              </div>
              <span className='text-xs font-semibold px-2.5 py-1 rounded-full bg-white/15 text-white tabular-nums'>
                Hari ke-11 / 28
              </span>
            </div>

            <div className='grid grid-cols-7 gap-2'>
              {PREVIEW_DAYS.map(item => (
                <div
                  key={item.day}
                  className={`aspect-square rounded-full flex items-center justify-center text-xs font-semibold tabular-nums transition-colors ${
                    item.taken
                      ? 'bg-[#D3EAE6] text-[#115E59]'
                      : item.today
                        ? 'bg-[#C26D53] text-white ring-2 ring-white/80 ring-offset-2 ring-offset-[#115E59]'
                        : 'bg-white/10 text-white/70 border border-white/15'
                  }`}
                >
                  {item.taken ? <Check size={13} strokeWidth={2.75} /> : item.day}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className='relative z-10 text-xs text-[#D3EAE6]/80'>
          Program Kesehatan Reproduksi Terencana
        </div>
      </div>
    </div>
  );
}

export default AuthCardLayout;
