import { Router } from 'express';
import { getDashboard } from '../controllers/dashboard.controller.js';
import { optionalAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', optionalAuth, getDashboard);

export default router;
