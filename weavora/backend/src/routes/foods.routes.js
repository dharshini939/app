import { Router } from 'express';
import { listTraditionalFoods } from '../controllers/foods.controller.js';

const router = Router();

router.get('/', listTraditionalFoods);

export default router;
