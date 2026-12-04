import { CalendarCheck, Calendar as CalendarIcon } from 'lucide-react';
import { Card } from '@/src/shared/components/ui/Card';
import { Badge } from '@/src/shared/components/ui/Badge';
import { ConsumptionLog } from '../types';
import { formatShortDate } from '../utils/dateHelpers';

export interface ConsumptionLogListProps {
  logs: ConsumptionLog[];
  filterLabel?: string;
}

export function ConsumptionLogList({
  logs,
  filterLabel,
}: ConsumptionLogListProps) {
  return (
    <Card padding='lg' className='relative overflow-visible border border-[#E6E1D8] bg-white'>
      <div className='flex items-center justify-between mb-4 pb-2.5 border-b border-[#EFECE6]'>
        <div className='flex items-center gap-2'>
          <h4 className='font-display text-sm sm:text-base font-semibold text-[#182220] flex items-center gap-2'>
            <CalendarCheck size={18} className='text-[#115E59]' />
            <span>Riwayat Aktivitas ({logs.length})</span>
          </h4>
          {filterLabel && filterLabel !== 'Semua catatan' && (
            <span className='hidden sm:inline-block text-[11px] text-[#115E59] font-semibold bg-[#E6F2F0] px-2.5 py-0.5 rounded-full border border-[#D3EAE6]'>
              {filterLabel}
            </span>
          )}
        </div>
      </div>

      <div className='flex flex-col divide-y divide-slate-100'>
        {logs.length > 0 ? (
          logs.map(log => {
            const isCompleted = log.status === 'ON_TIME' || log.status === 'LATE';
            return (
              <div
                key={log.id}
                className='py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3'
              >
                <div>
                  <div className='flex items-center gap-2 flex-wrap'>
                    <span className='text-xs sm:text-sm font-bold text-slate-800'>{log.title}</span>
                    <span className='text-[11px] text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100'>
                      {formatShortDate(log.scheduledDate)}
                    </span>
                  </div>
                  <p className='text-xs text-slate-500 mt-0.5'>
                    Jadwal: {log.scheduledTime} WIB {log.takenAt ? `• Diminum ${log.takenAt}` : ''}
                  </p>
                  {log.notes && (
                    <p className='text-[11px] text-slate-400 italic mt-0.5'>{log.notes}</p>
                  )}
                </div>

                <div className='shrink-0'>
                  {isCompleted ? (
                    <Badge variant='recorded' size='sm'>
                      ✓ Selesai
                    </Badge>
                  ) : (
                    <Badge variant='missed' size='sm'>
                      ✕ Terlewat
                    </Badge>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className='py-10 text-center text-xs text-slate-400 flex flex-col items-center gap-2'>
            <CalendarIcon size={26} className='text-slate-300' />
            <span>Tidak ada riwayat konsumsi untuk filter yang dipilih.</span>
          </div>
        )}
      </div>
    </Card>
  );
}
