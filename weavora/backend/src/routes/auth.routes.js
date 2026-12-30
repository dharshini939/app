import { Router } from 'express';
import {
  getCurrentUser,
  getSessions,
  login,
  logout,
  logoutAll,
  register,
} from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, getCurrentUser);
router.get('/sessions', requireAuth, getSessions);
router.post('/logout', requireAuth, logout);
router.post('/logout-all', requireAuth, logoutAll);

export default router;
