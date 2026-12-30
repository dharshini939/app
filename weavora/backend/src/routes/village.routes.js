import { Router } from 'express';
import { listVillageTraditions } from '../controllers/village.controller.js';

const router = Router();

router.get('/', listVillageTraditions);

export default router;
