import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, CalendarDays, BookOpen, Ribbon, User, FileText } from 'lucide-react';

export interface BottomNavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
}

export const USER_BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { name: 'Beranda', href: '/user/dashboard', icon: Home },
  { name: 'Monitoring', href: '/user/history', icon: CalendarDays },
  { name: 'Catatan', href: '/user/notes', icon: FileText },
  { name: 'Edukasi', href: '/user/education', icon: BookOpen },
  { name: 'SADARI', href: '/user/sadari', icon: Ribbon },
  { name: 'Profil', href: '/user/profile', icon: User },
];

export interface MobileBottomBarProps {
  items?: BottomNavItem[];
}

export default function MobileBottomBar({ items = USER_BOTTOM_NAV_ITEMS }: MobileBottomBarProps) {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <nav
      aria-label='Navigasi Bawah Mobile'
      className='fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E6E1D8]'
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className='max-w-md mx-auto h-16 px-1 sm:px-2 flex items-center justify-around'>
        {items.map(item => {
          let isActive = false;
          if (item.name === 'SADARI' || item.href === '/user/sadari') {
            isActive = pathname === '/user/sadari';
          } else if (item.name === 'Edukasi' || item.href === '/user/education') {
            isActive = pathname.startsWith('/user/education');
          } else if (item.href === '/user/dashboard') {
            isActive = pathname === '/user/dashboard' || pathname === '/user';
          } else {
            isActive = pathname === item.href || pathname.startsWith(item.href);
          }

          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex flex-col items-center justify-center flex-1 min-w-0 max-w-[64px] h-full py-1 px-0.5 sm:px-1 rounded-xl transition-colors duration-150 relative select-none ${
                isActive ? 'text-[#115E59]' : 'text-[#72827E] hover:text-[#115E59]'
              }`}
            >
              <div
                className={`flex items-center justify-center w-9 h-7 rounded-full transition-colors duration-200 ${
                  isActive ? 'bg-[#E6F2F0]' : 'bg-transparent'
                }`}
              >
                <Icon
                  size={18}
                  strokeWidth={isActive ? 2.2 : 1.75}
                  className={isActive ? 'text-[#115E59]' : 'text-[#72827E]'}
                />
              </div>

              <span
                className={`text-[10px] mt-0.5 tracking-tight truncate max-w-full leading-tight ${
                  isActive ? 'text-[#115E59] font-semibold' : 'text-[#72827E] font-medium'
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
