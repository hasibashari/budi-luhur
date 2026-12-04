import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminMobileBottomNav from './AdminMobileBottomNav';
import { AuthGuard } from '@/src/features/auth';
import MobileTopBar from '@/src/shared/components/MobileTopBar';

export default function AdminLayout() {
  const adminBadge = (
    <span className="px-2.5 py-0.5 rounded-full bg-[#115E59] text-white text-[10px] font-semibold uppercase tracking-wide">
      ADMIN
    </span>
  );

  return (
    <AuthGuard requiredRole='admin'>
      <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
        {/* Mobile Top App Bar (< md) */}
        <div className="block md:hidden">
          <MobileTopBar
            brandTitle="Pilluna"
            brandSubtitle="Portal Fasilitas Kesehatan KB"
            brandHref="/admin/dashboard"
            badge={adminBadge}
          />
        </div>

        {/* Main Workspace Layout (Desktop Sidebar on md+ & Content) */}
        <div className="flex flex-col md:flex-row flex-1">
          <AdminSidebar />
          <main className="flex-1 min-w-0 w-full p-4 sm:p-6 md:p-8 pb-28 md:pb-12 box-border">
            <div className="max-w-7xl w-full mx-auto">
              <Outlet />
            </div>
          </main>
        </div>

        {/* Fixed Mobile Bottom Navigation Bar (< md) */}
        <AdminMobileBottomNav />
      </div>
    </AuthGuard>
  );
}
