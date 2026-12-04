import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BarChart3,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';

export const ADMIN_BOTTOM_ITEMS = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Verifikasi', href: '/admin/verifications', icon: ShieldCheck },
  { name: 'User', href: '/admin/users', icon: Users },
  { name: 'Artikel', href: '/admin/articles', icon: BookOpen },
  { name: 'Laporan', href: '/admin/reports', icon: BarChart3 },
];

export default function AdminMobileBottomNav() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <nav
      className='fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E6E1D8]'
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label='Navigasi Bawah Admin'
    >
      <div className='flex items-center justify-around h-16 px-1 sm:px-2 max-w-lg mx-auto'>
        {ADMIN_BOTTOM_ITEMS.map(item => {
          const isActive =
            pathname === item.href ||
            (item.href !== '/admin/dashboard' && pathname?.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex flex-col items-center justify-center flex-1 min-w-0 max-w-[72px] h-full py-1 px-1 rounded-xl transition-colors duration-150 select-none ${
                isActive
                  ? 'text-[#115E59] font-semibold'
                  : 'text-[#72827E] hover:text-[#115E59] font-medium'
              }`}
            >
              <div
                className={`relative flex items-center justify-center w-9 h-7 rounded-full transition-colors duration-200 ${
                  isActive ? 'bg-[#E6F2F0] text-[#115E59]' : 'text-[#72827E]'
                }`}
              >
                <Icon size={18} className={isActive ? 'stroke-[2.2]' : 'stroke-[1.75]'} />
              </div>
              <span
                className={`text-[10px] mt-0.5 tracking-tight truncate max-w-full leading-tight ${
                  isActive ? 'font-semibold text-[#115E59]' : 'font-medium text-[#72827E]'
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
