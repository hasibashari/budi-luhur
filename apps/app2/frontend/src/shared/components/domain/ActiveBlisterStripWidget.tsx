import React, { useMemo } from 'react';
import { CalendarDays, Check, Clock, Info } from 'lucide-react';
import { Card } from '@/src/shared/components/ui/Card';
import { Badge } from '@/src/shared/components/ui/Badge';
import { getLocalDateString } from '@/src/features/consumption/utils/dateHelpers';

interface ActiveBlisterStripWidgetProps {
  streakCount: number;
  todayStatus: 'recorded' | 'missed' | 'pending';
  consecutiveDates?: string[];
  completedDates?: string[];
}

export const ActiveBlisterStripWidget: React.FC<ActiveBlisterStripWidgetProps> = ({
  streakCount,
  todayStatus,
  consecutiveDates = [],
  completedDates = [],
}) => {
  const today = useMemo(() => new Date(), []);
  const todayStr = getLocalDateString(today);
  const weekStart = useMemo(() => {
    const date = new Date(today);
    const day = date.getDay();
    date.setDate(date.getDate() - (day === 0 ? 6 : day - 1));
    date.setHours(0, 0, 0, 0);
    return date;
  }, [today]);

  const weekDates = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + index);
        const dateStr = getLocalDateString(date);
        const isToday = dateStr === todayStr;
        const isRecorded = isToday
          ? todayStatus === 'recorded'
          : completedDates.includes(dateStr) || consecutiveDates.includes(dateStr);

        return {
          dateStr,
          dayNumber: date.getDate(),
          dayName: date.toLocaleDateString('id-ID', { weekday: 'short' }),
          isToday,
          isRecorded,
          isMissed: isToday && todayStatus === 'missed',
          isFuture: dateStr > todayStr,
        };
      }),
    [completedDates, consecutiveDates, todayStr, todayStatus, weekStart],
  );

  return (
    <Card padding='md' className='border border-[#E6E1D8] bg-white'>
      <div className='mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5'>
        <div className='flex items-start sm:items-center gap-2.5'>
          <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D3EAE6] bg-[#E6F2F0] text-[#115E59] mt-0.5 sm:mt-0'>
            <CalendarDays size={18} strokeWidth={1.75} />
          </div>
          <div className='min-w-0 flex-1'>
            <div className='flex flex-wrap items-center gap-1.5 sm:gap-2'>
              <h3 className='font-display text-sm sm:text-base font-semibold tracking-tight text-[#182220]'>
                Blister Minggu Ini
              </h3>
              <Badge variant='protected' size='sm'>
                {streakCount} Hari Konsisten
              </Badge>
            </div>
            <p className='mt-0.5 text-xs text-[#72827E] leading-snug'>
              Pantau konsumsi pil harian pada minggu berjalan
            </p>
          </div>
        </div>

        <div className='hidden items-center gap-1.5 rounded-lg border border-[#E6E1D8] bg-[#FAF8F5] px-3 py-1.5 text-xs text-[#42524E] sm:flex tabular-nums shrink-0'>
          <Clock size={13} className='text-[#115E59]' />
          <span className='font-semibold text-[#182220]'>20:00 WIB</span>
        </div>
      </div>

      <div className='grid grid-cols-7 gap-1 sm:gap-2'>
        {weekDates.map(date => (
          <div
            key={date.dateStr}
            className='flex flex-col items-center justify-center gap-2 py-1.5 px-0.5'
          >
            <span
              className={`text-[10px] sm:text-[11px] font-semibold leading-none ${
                date.isToday
                  ? 'text-[#C26D53] font-bold'
                  : date.isRecorded
                    ? 'text-[#115E59]'
                    : date.isFuture
                      ? 'text-[#A9A295]'
                      : 'text-[#72827E]'
              }`}
            >
              {date.dayName}
            </span>
            <div
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold tabular-nums transition-colors ${
                date.isRecorded
                  ? 'bg-[#115E59] text-white'
                  : date.isMissed
                    ? 'bg-[#FAF0EC] text-[#A85840] border border-[#C26D53]/50'
                    : date.isFuture
                      ? 'bg-transparent text-[#A9A295] border border-dashed border-[#D6D0C4]'
                      : 'bg-[#FAF8F5] text-[#42524E] border border-[#E6E1D8]'
              } ${
                date.isToday && !date.isRecorded
                  ? 'ring-2 ring-[#C26D53] ring-offset-2 ring-offset-white text-[#C26D53] bg-white border-transparent'
                  : date.isToday && date.isRecorded
                    ? 'ring-2 ring-[#C26D53] ring-offset-2 ring-offset-white'
                    : ''
              }`}
            >
              {date.isRecorded ? <Check size={14} strokeWidth={2.75} /> : date.dayNumber}
            </div>
          </div>
        ))}
      </div>

      <div className='mt-3.5 flex flex-col justify-between gap-2 border-t border-[#EFECE6] pt-3 text-[11px] sm:flex-row sm:items-center'>
        <div className='flex flex-wrap items-center gap-3 text-[#72827E]'>
          <span className='flex items-center gap-1.5'>
            <span className='h-2 w-2 rounded-full bg-[#115E59]' />
            Selesai
          </span>
          <span className='flex items-center gap-1.5'>
            <span className='h-2 w-2 rounded-full bg-[#F3DBD3] border border-[#C26D53]' />
            Terlewat
          </span>
          <span className='flex items-center gap-1.5'>
            <span className='h-2 w-2 rounded-full bg-[#C26D53]' />
            Hari ini
          </span>
        </div>

        <div className='flex items-center gap-1.5 text-[#42524E]'>
          <Info size={12} className='shrink-0 text-[#115E59]' />
          <span>Lingkaran hijau menandakan dosis hari itu sudah dicatat</span>
        </div>
      </div>
    </Card>
  );
};
