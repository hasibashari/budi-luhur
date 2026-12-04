import { Flame, Shield, Clock } from 'lucide-react';

export interface MobileHealthStatsBarProps {
  streakCount: number;
  streakUnit: string;
  isReminderActive: boolean;
  scheduleTime?: string;
}

export function MobileHealthStatsBar({
  streakCount,
  streakUnit,
  isReminderActive,
  scheduleTime,
}: MobileHealthStatsBarProps) {
  return (
    <div className='flex md:hidden items-center justify-between gap-2 p-3 bg-white rounded-2xl border border-[#E6E1D8]'>
      <div className='flex items-center gap-2 min-w-0 flex-1'>
        <div className='w-8 h-8 rounded-full bg-[#FAF0EC] flex items-center justify-center text-[#C26D53] border border-[#F3DBD3] shrink-0'>
          <Flame size={15} className='fill-[#C26D53] text-[#C26D53]' />
        </div>
        <div className='min-w-0'>
          <span className='text-[10px] text-[#72827E] block leading-tight truncate'>
            Disiplin
          </span>
          <span className='text-xs font-bold text-[#182220] truncate block tabular-nums'>
            {streakCount} {streakUnit}
          </span>
        </div>
      </div>

      <div className='h-7 w-[1px] bg-[#E6E1D8] shrink-0' />

      <div className='flex items-center gap-2 min-w-0 flex-1'>
        <div className='w-8 h-8 rounded-full bg-[#E6F2F0] flex items-center justify-center text-[#115E59] border border-[#D3EAE6] shrink-0'>
          <Shield size={15} />
        </div>
        <div className='min-w-0'>
          <span className='text-[10px] text-[#72827E] block leading-tight truncate'>
            Proteksi
          </span>
          <span className='text-xs font-bold text-[#115E59] truncate block'>
            {streakCount >= 7 ? '99% Optimal' : 'Adaptasi'}
          </span>
        </div>
      </div>

      <div className='h-7 w-[1px] bg-[#E6E1D8] shrink-0' />

      <div className='flex items-center gap-2 min-w-0 flex-1'>
        <div className='w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E6E1D8] flex items-center justify-center text-[#42524E] shrink-0'>
          <Clock size={15} />
        </div>
        <div className='min-w-0'>
          <span className='text-[10px] text-[#72827E] block leading-tight truncate'>
            Jadwal
          </span>
          <span className='text-xs font-bold text-[#182220] truncate block tabular-nums'>
            {isReminderActive ? `${scheduleTime || '20:00'} WIB` : 'Nonaktif'}
          </span>
        </div>
      </div>
    </div>
  );
}
