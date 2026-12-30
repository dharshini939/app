import { Router } from 'express';
import { listArtsAndCrafts } from '../controllers/arts.controller.js';

const router = Router();

router.get('/', listArtsAndCrafts);

export default router;
