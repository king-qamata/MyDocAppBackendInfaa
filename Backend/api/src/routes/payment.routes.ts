import { Router } from 'express';
import { paymentService } from '../services/payment.service';

const router = Router();

router.post('/webhook/:provider', async (req, res, next) => {
  try {
    await paymentService.handleWebhook(req.body, req.params.provider);
    res.status(200).json({ received: true });
  } catch (error) {
    next(error);
  }
});

export default router;
