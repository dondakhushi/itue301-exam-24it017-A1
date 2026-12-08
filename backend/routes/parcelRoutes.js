import { Router } from 'express';
import asyncHandler from '../middleware/asyncHandler.js';
import {
  cancelParcel,
  createParcel,
  listMyParcels,
  updateParcelStatus,
} from '../controllers/parcelController.js';
import authGuard from '../middleware/authGuard.js';
import authorize from '../middleware/authorize.js';
import validateParcel from '../middleware/validateParcel.js';

const router = Router();

router.post(
  '/',
  authGuard,
  authorize('customer'),
  validateParcel,
  asyncHandler(createParcel),
);
router.get('/my', authGuard, authorize('customer'), asyncHandler(listMyParcels));
router.patch(
  '/:id/cancel',
  authGuard,
  authorize('customer'),
  asyncHandler(cancelParcel),
);
router.patch(
  '/:id/status',
  authGuard,
  authorize('agent', 'admin'),
  asyncHandler(updateParcelStatus),
);

export default router;
