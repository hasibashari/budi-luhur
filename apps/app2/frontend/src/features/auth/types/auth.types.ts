export type UserRole = 'admin' | 'user';
export type VerificationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  phone?: string;
  gender?: 'Perempuan' | 'Laki-laki';
  schoolOrOrg?: string;
  friendCode?: string;
  pillType?: string;
  streakCount?: number;
  isProfileComplete?: boolean;
  verificationStatus?: VerificationStatus;
  rejectionReason?: string;
}

export interface LoginCredentials {
  email: string;
  password?: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password?: string;
  phone?: string;
  gender?: 'Perempuan';
}

export interface ResetPasswordCredentials {
  resetToken: string;
  newPassword: string;
  confirmPassword?: string;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitializing: boolean;
  hasCompletedOnboarding: boolean;
}

export interface AuthContextValue extends AuthState {
  login: (
    credentials: LoginCredentials,
  ) => Promise<{
    success: boolean;
    user?: AuthUser;
    error?: string;
    redirectTo?: string;
    isProfileComplete?: boolean;
  }>;
  register: (
    data: RegisterCredentials,
  ) => Promise<{
    success: boolean;
    user?: AuthUser;
    redirectTo?: string;
    isProfileComplete?: boolean;
    error?: string;
    message?: string;
  }>;
  verifyResetEmail: (email: string) => Promise<{
    success: boolean;
    resetToken?: string;
    email?: string;
    error?: string;
    message?: string;
  }>;
  resetPassword: (
    credentials: ResetPasswordCredentials,
  ) => Promise<{ success: boolean; error?: string; message?: string }>;
  logout: () => void;
  deleteAccount: () => Promise<{ success: boolean; error?: string; message?: string }>;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  updateUser: (data: Partial<AuthUser>) => void;
}
