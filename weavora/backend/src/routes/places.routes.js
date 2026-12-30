import { Router } from 'express';
import { listHistoricalPlaces } from '../controllers/places.controller.js';

const router = Router();

router.get('/', listHistoricalPlaces);

export default router;
