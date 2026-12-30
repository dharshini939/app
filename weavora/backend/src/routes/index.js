import { Router } from 'express';
import artsRoutes from './arts.routes.js';
import authRoutes from './auth.routes.js';
import dashboardRoutes from './dashboard.routes.js';
import festivalsRoutes from './festivals.routes.js';
import foodsRoutes from './foods.routes.js';
import healthRoutes from './health.routes.js';
import heritageRoutes from './heritage.routes.js';
import placesRoutes from './places.routes.js';
import profileRoutes from './profile.routes.js';
import villageRoutes from './village.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/heritage', heritageRoutes);
router.use('/village-traditions', villageRoutes);
router.use('/festivals', festivalsRoutes);
router.use('/foods', foodsRoutes);
router.use('/arts-crafts', artsRoutes);
router.use('/historical-places', placesRoutes);

export default router;
