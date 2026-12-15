import { Router } from 'express';
import { AuthController } from './auth.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { authRateLimiter } from '../../middlewares/rateLimit.middleware.js';

export const authRoutes = Router();

authRoutes.post('/login', authRateLimiter, AuthController.login);
authRoutes.post('/register', authRateLimiter, AuthController.register);
authRoutes.post('/verify-email', authRateLimiter, AuthController.verifyEmail);
authRoutes.post('/resend-verification', authRateLimiter, AuthController.resendVerification);
authRoutes.post('/forgot-password', authRateLimiter, AuthController.forgotPassword);
authRoutes.post('/reset-password', authRateLimiter, AuthController.resetPassword);
authRoutes.get('/session', authMiddleware as any, AuthController.getSession as any);
authRoutes.delete('/account', authMiddleware as any, AuthController.deleteAccount as any);

export default authRoutes;
