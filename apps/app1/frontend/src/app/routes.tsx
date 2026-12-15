import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthGuard } from '@/src/features/auth/components/AuthGuard';
import { GuestGuard } from '@/src/features/auth/components/GuestGuard';
import { LoginView, RegisterView, ForgotPasswordView, VerifyEmailView } from '@/src/features/auth';
import { SplashView } from '@/src/features/splash';
import { OnboardingView } from '@/src/features/onboarding';

// User Portal Views
import { UserLayout, DashboardView, SetupProfileView, ProfileView, AboutAppView } from '@/src/features/user';
import { ScheduleView } from '@/src/features/schedule';
import { HistoryView } from '@/src/features/monitoring';
import { BuddyView } from '@/src/features/buddy';
import { EducationView, ArticleDetailView } from '@/src/features/education';
import { ConsultationView } from '@/src/features/consultation';

// Admin Portal Views
import {
  AdminLayout,
  AdminDashboardView,
  UserManagementView,
  ScheduleManagementView,
  ArticleManagementView,
  ReportAnalyticsView,
  AdminProfileView,
} from '@/src/features/admin';

export function AppRoutes() {
  return (
    <Routes>
      {/* Public / Entry Routes */}
      <Route path='/' element={<Navigate to='/onboarding' replace />} />
      <Route
        path='/onboarding'
        element={
          <GuestGuard>
            <OnboardingView />
          </GuestGuard>
        }
      />
      <Route
        path='/splash'
        element={
          <GuestGuard>
            <SplashView />
          </GuestGuard>
        }
      />

      {/* Guest Only Auth Routes */}
      <Route
        path='/auth/login'
        element={
          <GuestGuard>
            <LoginView />
          </GuestGuard>
        }
      />
      <Route
        path='/auth/register'
        element={
          <GuestGuard>
            <RegisterView />
          </GuestGuard>
        }
      />
      <Route
        path='/auth/forgot-password'
        element={
          <GuestGuard>
            <ForgotPasswordView />
          </GuestGuard>
        }
      />
      <Route
        path='/auth/verify-email'
        element={
          <GuestGuard>
            <VerifyEmailView />
          </GuestGuard>
        }
      />

      {/* Dedicated Setup Profile Route */}
      <Route
        path='/user/setup'
        element={
          <AuthGuard allowedRoles={['user', 'admin']}>
            <SetupProfileView />
          </AuthGuard>
        }
      />

      {/* Protected User Portal Routes */}
      <Route
        path='/user'
        element={
          <AuthGuard allowedRoles={['user', 'admin']}>
            <UserLayout />
          </AuthGuard>
        }
      >
        <Route index element={<Navigate to='/user/dashboard' replace />} />
        <Route path='dashboard' element={<DashboardView />} />
        <Route path='schedule' element={<ScheduleView />} />
        <Route path='history' element={<HistoryView />} />
        <Route path='buddy' element={<BuddyView />} />
        <Route path='education' element={<EducationView />} />
        <Route path='education/:id' element={<ArticleDetailView />} />
        <Route path='consultation' element={<ConsultationView />} />
        <Route path='profile' element={<ProfileView />} />
        <Route path='about' element={<AboutAppView />} />
      </Route>

      {/* Protected Admin Portal Routes */}
      <Route
        path='/admin'
        element={
          <AuthGuard allowedRoles={['admin']}>
            <AdminLayout />
          </AuthGuard>
        }
      >
        <Route index element={<Navigate to='/admin/dashboard' replace />} />
        <Route path='dashboard' element={<AdminDashboardView />} />
        <Route path='users' element={<UserManagementView />} />
        <Route path='schedules' element={<ScheduleManagementView />} />
        <Route path='articles' element={<ArticleManagementView />} />
        <Route path='articles/:id' element={<ArticleDetailView backHref='/admin/articles' />} />
        <Route path='reports' element={<ReportAnalyticsView />} />
        <Route path='profile' element={<AdminProfileView />} />
        <Route path='about' element={<AboutAppView />} />
      </Route>

      {/* Fallback */}
      <Route path='*' element={<Navigate to='/auth/login' replace />} />
    </Routes>
  );
}

export default AppRoutes;
