import { Router } from 'express';
import { ConsultationController } from './consultation.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { roleMiddleware } from '../../middlewares/role.middleware.js';
import { aiRateLimiter } from '../../middlewares/rateLimit.middleware.js';

export const consultationRoutes = Router();

consultationRoutes.post('/ask', aiRateLimiter, authMiddleware as any, ConsultationController.askQuestion as any);
consultationRoutes.post('/generate-article', aiRateLimiter, authMiddleware as any, roleMiddleware(['admin']) as any, ConsultationController.generateArticleDraft as any);
consultationRoutes.post('/generate-nudge', aiRateLimiter, authMiddleware as any, roleMiddleware(['admin']) as any, ConsultationController.generateNudge as any);

export default consultationRoutes;
