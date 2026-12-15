import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Clock,
  CalendarDays,
  FileText,
  BookOpen,
  User,
  LogOut,
  Pill,
  Ribbon,
  ShieldCheck,
  Info,
} from 'lucide-react';
import { Avatar } from '@/src/shared/components/ui/Avatar';
import { useAuth } from '@/src/features/auth';

export const USER_NAV_ITEMS = [
  { name: 'Beranda', href: '/user/dashboard', icon: Home },
  { name: 'Pengingat', href: '/user/schedule', icon: Clock },
  { name: 'Monitoring', href: '/user/history', icon: CalendarDays },
  { name: 'Catatan', href: '/user/notes', icon: FileText },
  { name: 'Edukasi', href: '/user/education', icon: BookOpen },
  { name: 'SADARI', href: '/user/sadari', icon: Ribbon },
  { name: 'Profil & Akun', href: '/user/profile', icon: User },
  { name: 'Tentang Aplikasi', href: '/user/about', icon: Info },
];

export default function UserSidebar() {
  const location = useLocation();
  const pathname = location.pathname;
  const { user, logout } = useAuth();
  const userName = user?.name || 'Pengguna Pilluna';
  const avatarUrl = user?.avatarUrl || '';

  return (
    <aside className='w-64 h-screen sticky top-0 bg-white border-r border-[#E6E1D8] flex flex-col justify-between p-4 z-40 select-none'>
      {/* Brand & Logo Header */}
      <div>
        <Link
          to='/user/dashboard'
          className='flex items-center gap-3 px-2 py-3 rounded-xl hover:bg-[#FAF8F5] transition-colors mb-5'
        >
          <div className='w-9 h-9 rounded-xl bg-[#115E59] text-white flex items-center justify-center'>
            <Pill size={18} className='rotate-45 text-white' />
          </div>
          <div>
            <span className='font-display text-lg font-semibold text-[#182220] tracking-tight block leading-none'>
              Pilluna
            </span>
            <span className='text-[11px] font-medium text-[#72827E] mt-1 block'>
              Pendamping Pil KB
            </span>
          </div>
        </Link>

        {/* Navigation List */}
        <nav className='flex flex-col gap-1'>
          {USER_NAV_ITEMS.map(item => {
            const Icon = item.icon;
            let isActive = false;
            if (item.href === '/user/sadari') {
              isActive = pathname === '/user/sadari';
            } else if (item.href === '/user/education') {
              isActive = pathname.startsWith('/user/education');
            } else if (item.href === '/user/dashboard') {
              isActive = pathname === '/user/dashboard' || pathname === '/user';
            } else {
              isActive = pathname === item.href;
            }

            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#E6F2F0] text-[#115E59] font-semibold'
                    : 'text-[#42524E] font-medium hover:text-[#182220] hover:bg-[#FAF8F5]'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-[#115E59]' : 'text-[#72827E]'} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Area: User Card & Sign Out */}
      <div className='pt-4 border-t border-[#E6E1D8] flex flex-col gap-2'>
        {/* User Badge */}
        <Link
          to='/user/profile'
          className='flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1D8] hover:border-[#115E59]/40 transition-colors'
        >
          <Avatar
            src={avatarUrl}
            name={userName}
            size='sm'
            ringClassName='ring-2 ring-[#D3EAE6] shrink-0'
          />
          <div className='min-w-0 flex-1'>
            <span className='text-xs font-semibold text-[#182220] truncate block'>{userName}</span>
            <span className='text-[10px] text-[#115E59] font-medium flex items-center gap-1 mt-0.5'>
              <ShieldCheck size={11} />
              <span>Akseptor Aktif</span>
            </span>
          </div>
        </Link>

        {/* Sign Out Action */}
        <button
          type='button'
          onClick={() => logout()}
          className='flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#A85840] hover:bg-[#FAF0EC] rounded-xl transition-colors cursor-pointer'
        >
          <LogOut size={15} />
          <span>Keluar dari Akun</span>
        </button>
      </div>
    </aside>
  );
}
