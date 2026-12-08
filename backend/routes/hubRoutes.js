import { Router } from 'express';
import { listHubs } from '../controllers/hubController.js';

const router = Router();

router.get('/', listHubs);

export default router;
