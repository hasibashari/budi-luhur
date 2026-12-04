import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, CalendarDays, BookOpen, Ribbon, FileText } from 'lucide-react';

export interface QuickActionItem {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  iconBg: string;
  iconColor: string;
}

export const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'schedule',
    label: 'Jadwal',
    sublabel: 'Alarm 20:00',
    href: '/user/schedule',
    icon: Clock,
    iconBg: 'bg-[#FAF0EC] text-[#C26D53] border border-[#F3DBD3]',
    iconColor: '#C26D53',
  },
  {
    id: 'history',
    label: 'Kalender',
    sublabel: 'Blister 28 Pil',
    href: '/user/history',
    icon: CalendarDays,
    iconBg: 'bg-[#E6F2F0] text-[#115E59] border border-[#D3EAE6]',
    iconColor: '#115E59',
  },
  {
    id: 'notes',
    label: 'Catatan',
    sublabel: 'Log Harian',
    href: '/user/notes',
    icon: FileText,
    iconBg: 'bg-[#E6F2F0] text-[#115E59] border border-[#D3EAE6]',
    iconColor: '#115E59',
  },
  {
    id: 'education',
    label: 'Edukasi',
    sublabel: 'Panduan Pil',
    href: '/user/education',
    icon: BookOpen,
    iconBg: 'bg-[#FAF8F5] text-[#42524E] border border-[#E6E1D8]',
    iconColor: '#42524E',
  },
  {
    id: 'sadari',
    label: 'SADARI',
    sublabel: 'Periksa Payudara',
    href: '/user/sadari',
    icon: Ribbon,
    iconBg: 'bg-[#FAF0EC] text-[#A85840] border border-[#F3DBD3]',
    iconColor: '#A85840',
  },
];

export interface QuickActionProps {
  className?: string;
}

export function QuickAction({ className = '' }: QuickActionProps) {
  return (
    <div className={`w-full bg-white p-4 rounded-2xl border border-[#E6E1D8] ${className}`}>
      <div className='flex items-center justify-between mb-3'>
        <h4 className='font-display text-sm font-semibold text-[#182220] tracking-tight'>
          Menu Cepat
        </h4>
      </div>

      <div className='grid grid-cols-5 gap-1.5 sm:gap-2'>
        {QUICK_ACTIONS.map(action => {
          const Icon = action.icon;
          return (
            <Link
              key={action.id}
              to={action.href}
              className='flex flex-col items-center group text-center p-1.5 rounded-xl hover:bg-[#FAF8F5] transition-colors'
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${action.iconBg}`}
              >
                <Icon size={18} strokeWidth={1.75} />
              </div>
              <span className='text-[10px] sm:text-[11px] font-semibold text-[#182220] group-hover:text-[#115E59] mt-1.5 transition-colors leading-tight truncate w-full'>
                {action.label}
              </span>
              <span className='hidden sm:block text-[9px] text-[#72827E] truncate w-full mt-0.5'>
                {action.sublabel}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default QuickAction;
