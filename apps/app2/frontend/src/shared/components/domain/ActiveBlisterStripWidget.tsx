import React, { useMemo } from 'react';
import { CalendarDays, Check, Clock, Info } from 'lucide-react';
import { Card } from '@/src/shared/components/ui/Card';
import { Badge } from '@/src/shared/components/ui/Badge';

interface ActiveBlisterStripWidgetProps {
  streakCount: number;
  todayStatus: 'recorded' | 'missed' | 'pending';
  consecutiveDates?: string[];
  completedDates?: string[];
}

const getLocalDateString = (date: Date) => {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(date);
};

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
        <div className='flex items-center gap-2.5'>
          <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D3EAE6] bg-[#E6F2F0] text-[#115E59]'>
            <CalendarDays size={18} strokeWidth={1.75} />
          </div>
          <div>
            <div className='flex flex-wrap items-center gap-1.5 sm:gap-2'>
              <h3 className='font-display text-sm sm:text-base font-semibold tracking-tight text-[#182220]'>
                Blister Minggu Ini
              </h3>
              <Badge variant='protected' size='sm'>
                {streakCount} Hari Konsisten
              </Badge>
            </div>
            <p className='mt-0.5 text-xs text-[#72827E]'>
              Pantau konsumsi pil harian pada minggu berjalan
            </p>
          </div>
        </div>

        <div className='hidden items-center gap-1.5 rounded-lg border border-[#E6E1D8] bg-[#FAF8F5] px-3 py-1.5 text-xs text-[#42524E] sm:flex tabular-nums'>
          <Clock size={13} className='text-[#115E59]' />
          <span className='font-semibold text-[#182220]'>20:00 WIB</span>
        </div>
      </div>

      <div className='grid grid-cols-7 gap-1.5 sm:gap-2.5'>
        {weekDates.map(date => (
          <div
            key={date.dateStr}
            className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border py-2.5 px-1 transition-colors ${
              date.isToday ? 'ring-2 ring-[#C26D53] ring-offset-1' : ''
            } ${
              date.isRecorded
                ? 'border-[#115E59] bg-[#115E59] text-white'
                : date.isMissed
                  ? 'border-[#F3DBD3] bg-[#FAF0EC] text-[#A85840]'
                  : date.isFuture
                    ? 'border-[#EFECE6] bg-[#FAF8F5] text-[#A9A295]'
                    : 'border-[#E6E1D8] bg-white text-[#42524E]'
            }`}
          >
            <span
              className={`text-[10px] font-semibold ${
                date.isToday
                  ? date.isRecorded
                    ? 'text-[#D3EAE6]'
                    : 'text-[#C26D53]'
                  : date.isRecorded
                    ? 'text-[#D3EAE6]'
                    : 'text-[#72827E]'
              }`}
            >
              {date.dayName}
            </span>
            <div
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold tabular-nums ${
                date.isRecorded
                  ? 'bg-white/20 text-white'
                  : date.isMissed
                    ? 'bg-[#F3DBD3] text-[#A85840]'
                    : date.isToday
                      ? 'bg-[#FAF0EC] text-[#C26D53]'
                      : 'bg-[#FAF8F5] text-[#42524E]'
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
