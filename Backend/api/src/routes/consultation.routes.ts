import { Router } from 'express';
import { ConsultationController } from '../controllers/consultation.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { rateLimiter } from '../middleware/rate-limit.middleware';
import { asyncHandler } from '../middleware/async-handler';

const router = Router();
const consultationController = new ConsultationController();

router.use(authMiddleware.authenticate);

router.post('/request', rateLimiter.consultationRequest(), asyncHandler((req, res) => consultationController.requestConsultation(req, res)));
router.post('/accept', asyncHandler((req, res) => consultationController.acceptConsultation(req, res)));
router.get('/patient/history', asyncHandler((req, res) => consultationController.getPatientHistory(req, res)));
router.get('/doctor/schedule', asyncHandler((req, res) => consultationController.getDoctorSchedule(req, res)));
router.post('/:consultationId/start', asyncHandler((req, res) => consultationController.startConsultation(req, res)));
router.post('/:consultationId/complete', asyncHandler((req, res) => consultationController.completeConsultation(req, res)));
router.post('/:consultationId/rate', asyncHandler((req, res) => consultationController.rateDoctor(req, res)));
router.post('/:consultationId/escalate', asyncHandler((req, res) => consultationController.escalateTier(req, res)));
router.get('/:consultationId', asyncHandler((req, res) => consultationController.getConsultation(req, res)));

export default router;
