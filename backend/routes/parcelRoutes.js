import { Router } from 'express';
import { createParcel, listParcels } from '../controllers/parcelController.js';

const router = Router();

router.get('/', listParcels);
router.post('/', createParcel);

export default router;
