import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, Pill, Menu } from 'lucide-react';
import { Avatar } from './ui/Avatar';
import useNotificationPermission from '../hooks/useNotificationPermission';

export interface MobileTopBarProps {
  onOpenSidebar?: () => void;
  brandTitle?: React.ReactNode;
  brandSubtitle?: string;
  brandHref?: string;
  badge?: React.ReactNode;
  rightAction?: React.ReactNode;
  userName?: string;
  avatarUrl?: string | null;
}

export default function MobileTopBar({
  onOpenSidebar,
  brandTitle,
  brandSubtitle,
  brandHref = '/user/dashboard',
  badge,
  rightAction,
  userName = 'Akseptor',
  avatarUrl,
}: MobileTopBarProps) {
  const { request, isGranted, isDenied } = useNotificationPermission();

  return (
    <header className='sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E6E1D8]'>
      <div className='w-full px-4 h-14 flex items-center justify-between'>
        {/* Left: Sidebar Toggle Button (if onOpenSidebar provided) + Brand */}
        <div className='flex items-center gap-2.5'>
          {onOpenSidebar && (
            <button
              type='button'
              onClick={onOpenSidebar}
              className='w-9 h-9 rounded-xl bg-white border border-[#E6E1D8] text-[#182220] hover:text-[#115E59] hover:bg-[#F2F8F7] flex items-center justify-center transition-colors cursor-pointer shrink-0'
              aria-label='Buka Menu Navigasi'
            >
              <Menu size={20} />
            </button>
          )}

          <Link to={brandHref} className='flex items-center gap-2.5 text-inherit no-underline'>
            <div className='w-8 h-8 rounded-xl bg-[#115E59] text-white flex items-center justify-center shrink-0'>
              <Pill size={15} className='rotate-45 text-white' />
            </div>

            <div className='flex flex-col'>
              <div className='flex items-center gap-1.5'>
                <span className='font-display text-sm font-semibold text-[#182220] leading-tight'>
                  {brandTitle || `Hai, ${userName}`}
                </span>
                {badge}
              </div>
              {brandSubtitle ? (
                <span className='text-[10px] sm:text-[11px] text-[#72827E] leading-none mt-0.5'>
                  {brandSubtitle}
                </span>
              ) : (
                <span className='text-[10px] sm:text-[11px] text-[#115E59] font-medium leading-none mt-0.5'>
                  Pilluna KB
                </span>
              )}
            </div>
          </Link>
        </div>

        {/* Right: Notification & Profile Avatar */}
        {rightAction ? (
          rightAction
        ) : (
          <div className='flex items-center gap-2 shrink-0'>
            {/* Notification Bell */}
            <button
              type='button'
              onClick={() => request()}
              className='w-9 h-9 rounded-full bg-white border border-[#E6E1D8] flex items-center justify-center text-[#42524E] hover:text-[#115E59] hover:bg-[#F2F8F7] transition-colors relative cursor-pointer'
              aria-label={isGranted ? 'Notifikasi aktif' : 'Aktifkan notifikasi'}
              title={isDenied ? 'Notifikasi diblokir. Izinkan dari pengaturan browser.' : undefined}
            >
              <Bell size={17} />
              <span className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full ring-2 ring-white ${isGranted ? 'bg-[#115E59]' : 'bg-[#C26D53]'}`} />
            </button>

            {/* Profile Avatar with initials fallback */}
            <Link
              to={brandHref.includes('admin') ? '/admin/profile' : '/user/profile'}
              className='block transition-transform active:scale-95'
              aria-label='Profil Pengguna'
            >
              <Avatar
                src={avatarUrl}
                name={userName}
                size='sm'
                ringClassName='ring-2 ring-[#D3EAE6] hover:ring-[#115E59]'
              />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
