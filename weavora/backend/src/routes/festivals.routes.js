import { Router } from 'express';
import { listFestivals } from '../controllers/festivals.controller.js';

const router = Router();

router.get('/', listFestivals);

export default router;
