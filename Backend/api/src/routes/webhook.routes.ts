import { Router } from 'express';
import { acsService } from '../services/acs.service';

const router = Router();

router.post('/acs', async (req, res, next) => {
  try {
    const events = Array.isArray(req.body) ? req.body : [req.body];
    await Promise.all(events.map((event) => acsService.handleCallback(event)));
    res.status(200).json({ processed: events.length });
  } catch (error) {
    next(error);
  }
});

export default router;
