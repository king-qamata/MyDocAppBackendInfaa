import { Router } from 'express';
import { healthService } from '../services/health.service';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const health = await healthService.checkHealth();
    const statusCode = health.status === 'unhealthy' ? 503 : 200;
    res.status(statusCode).json(health);
  } catch (error) {
    next(error);
  }
});

router.get('/metrics', async (_req, res, next) => {
  try {
    const metrics = await healthService.getMetrics();
    res.status(200).json(metrics);
  } catch (error) {
    next(error);
  }
});

export default router;
