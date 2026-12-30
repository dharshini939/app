import { Router } from 'express';
import { listHeritageEntries } from '../controllers/heritage.controller.js';

const router = Router();

router.get('/', listHeritageEntries);

export default router;
