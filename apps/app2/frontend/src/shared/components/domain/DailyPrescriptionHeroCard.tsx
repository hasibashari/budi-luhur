import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  AlertCircle,
  Pill,
  ArrowRight,
  Info,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export type ConsumptionStatus = 'recorded' | 'missed' | 'pending';

export interface DailyPrescriptionHeroCardProps {
  initialStatus?: ConsumptionStatus;
  initialRecordedTime?: string;
  targetTime?: string;
  pillDayNumber?: number;
  totalPills?: number;
  pillType?: 'active' | 'placebo';
  onStatusChange?: (newStatus: ConsumptionStatus) => void;
  className?: string;
}

export function DailyPrescriptionHeroCard({
  initialStatus = 'pending',
  initialRecordedTime = '',
  targetTime = '20:00 WIB',
  pillDayNumber = 14,
  totalPills = 28,
  pillType = 'active',
  onStatusChange,
  className = '',
}: DailyPrescriptionHeroCardProps) {
  const [status, setStatus] = useState<ConsumptionStatus>(initialStatus);
  const [recordedTime, setRecordedTime] = useState<string>(initialRecordedTime);

  // Sync if initial status changes from parent
  React.useEffect(() => {
    setStatus(initialStatus);
  }, [initialStatus]);

  React.useEffect(() => {
    setRecordedTime(initialRecordedTime);
  }, [initialRecordedTime]);

  const handleSetRecorded = () => {
    const timeStr =
      new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
    setStatus('recorded');
    setRecordedTime(timeStr);
    onStatusChange?.('recorded');
  };

  const handleSetMissed = () => {
    setStatus('missed');
    onStatusChange?.('missed');
  };

  const handleReset = () => {
    setStatus('pending');
    onStatusChange?.('pending');
  };

  const isPlacebo = pillType === 'placebo';

  return (
    <Card
      padding='lg'
      className={`relative overflow-hidden border border-[#E6E1D8] bg-white ${className}`}
    >
      {/* Top Header: Pill Cycle Position & Protection Badge */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 border-b border-[#EFECE6] mb-5'>
        <div className='flex items-center gap-3'>
          <div className='w-9 h-9 rounded-xl bg-[#E6F2F0] text-[#115E59] flex items-center justify-center shrink-0'>
            <Pill size={17} className='rotate-45' />
          </div>
          <div>
            <h4 className='font-display text-sm sm:text-base font-semibold text-[#182220] leading-tight'>
              {isPlacebo ? 'Fase Pil Plasebo (Jeda Haid)' : 'Fase Pil Aktif Hormon'}
            </h4>
            <span className='text-xs text-[#72827E] tabular-nums'>
              Butir ke-{pillDayNumber} dari {totalPills} dalam siklus
            </span>
          </div>
        </div>

        <div className='self-start sm:self-auto'>
          <Badge
            variant={status === 'recorded' ? 'protected' : status === 'missed' ? 'missed' : 'today'}
            size='sm'
            dot
          >
            {status === 'recorded'
              ? 'Terlindungi 99%'
              : status === 'missed'
                ? 'Terlewat'
                : 'Menunggu Jam Minum'}
          </Badge>
        </div>
      </div>

      {/* Main Prescription Details: Target Time & Action Button */}
      {status === 'pending' && (
        <div className='flex flex-col gap-4'>
          <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6E1D8]'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-white text-[#C26D53] border border-[#F3DBD3] flex items-center justify-center shrink-0'>
                <Clock size={19} />
              </div>
              <div>
                <span className='text-[11px] font-medium text-[#72827E] block leading-none'>
                  Jadwal Rutin Hari Ini
                </span>
                <span className='text-lg font-bold text-[#182220] mt-1 block leading-tight tabular-nums'>
                  {targetTime}
                </span>
                <span className='text-xs text-[#42524E] mt-0.5 block'>
                  Minum 1 pil dengan air mineral setelah makan.
                </span>
              </div>
            </div>

            <div className='text-left sm:text-right shrink-0 self-start sm:self-auto'>
              <span className='inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#115E59] bg-[#E6F2F0] px-3 py-1 rounded-full border border-[#D3EAE6]'>
                <ShieldCheck size={12} />
                Efektivitas 99%
              </span>
            </div>
          </div>

          {/* Primary Action Button (1-Tap Big Confirm Button) */}
          <div className='flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1'>
            <Button
              variant='primary'
              size='lg'
              shape='rounded'
              fullWidth
              className='h-12 text-sm sm:text-base font-semibold flex items-center justify-center gap-2'
              icon={<CheckCircle2 size={18} />}
              onClick={handleSetRecorded}
            >
              Catat Sudah Minum Pil
            </Button>

            <button
              type='button'
              onClick={handleSetMissed}
              className='text-xs font-medium text-[#72827E] hover:text-[#A85840] px-3 py-2 transition-colors cursor-pointer text-center sm:self-auto shrink-0 hover:bg-[#FAF0EC] rounded-xl'
            >
              Terlewat hari ini?
            </button>
          </div>
        </div>
      )}

      {/* State Recorded: Calm Medical Confirmation */}
      {status === 'recorded' && (
        <div className='p-4 rounded-2xl bg-[#E6F2F0] border border-[#D3EAE6] flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 rounded-xl bg-[#115E59] text-white flex items-center justify-center shrink-0'>
              <ShieldCheck size={20} />
            </div>
            <div>
              <h5 className='text-sm sm:text-base font-semibold text-[#182220] leading-tight'>
                Pil Hari Ini Tercatat Diminum
              </h5>
              <p className='text-xs text-[#115E59] font-medium flex items-center gap-1.5 mt-0.5 tabular-nums'>
                <Clock size={12} />
                <span>Pukul {recordedTime || targetTime}</span>
              </p>
            </div>
          </div>

          <div className='flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#D3EAE6]'>
            <span className='text-[11px] text-[#42524E] hidden sm:inline'>
              Perlindungan aktif terjaga
            </span>
            <button
              type='button'
              onClick={handleReset}
              className='text-xs font-semibold text-[#42524E] hover:text-[#115E59] underline cursor-pointer py-1'
            >
              Ubah Catatan
            </button>
          </div>
        </div>
      )}

      {/* State Missed: Calm Clinical Guidance */}
      {status === 'missed' && (
        <div className='p-4 rounded-2xl bg-[#FAF0EC] border border-[#F3DBD3] flex flex-col gap-3'>
          <div className='flex items-start justify-between gap-3'>
            <div className='flex items-start gap-3'>
              <div className='w-10 h-10 rounded-xl bg-[#C26D53] text-white flex items-center justify-center shrink-0 mt-0.5'>
                <AlertCircle size={20} />
              </div>
              <div>
                <h5 className='text-sm sm:text-base font-semibold text-[#182220] leading-tight'>
                  Jadwal Pil Hari Ini Terlewat
                </h5>
                <p className='text-xs text-[#A85840] mt-1 leading-relaxed'>
                  Segera minum 1 pil sekarang begitu teringat, dan minum pil berikutnya pada jam
                  rutin biasa (meskipun harus minum 2 pil dalam satu hari).
                </p>
              </div>
            </div>

            <button
              type='button'
              onClick={handleReset}
              className='text-xs font-semibold text-[#A85840] hover:underline cursor-pointer shrink-0 py-1'
            >
              Ubah
            </button>
          </div>

          <div className='flex flex-col sm:flex-row sm:items-center justify-between pt-2 border-t border-[#F3DBD3] text-[11px] gap-1.5'>
            <span className='text-[#42524E]'>
              Jika terlambat &gt;12 jam: gunakan pengaman cadangan selama 7 hari.
            </span>
            <Link
              to='/user/education'
              className='text-[#115E59] font-semibold hover:underline inline-flex items-center gap-1 shrink-0 self-start sm:self-auto'
            >
              <span>Lihat Panduan Medis</span>
              <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      )}

      {/* Footer Helper Link */}
      <div className='mt-4 pt-3 border-t border-[#EFECE6] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs text-[#72827E]'>
        <span className='inline-flex items-center gap-1.5 text-[11px]'>
          <Info size={13} className='text-[#115E59] shrink-0' />
          <span>Aturan: Minum di jam yang sama setiap hari</span>
        </span>
        <Link
          to='/user/education'
          className='text-[#115E59] hover:text-[#0F4C47] font-semibold text-[11px] hover:underline self-start sm:self-auto'
        >
          Panduan Lupa Minum Pil
        </Link>
      </div>
    </Card>
  );
}

export default DailyPrescriptionHeroCard;
