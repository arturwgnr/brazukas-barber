import { Router } from 'express';
import { health } from '../controllers/healthController.js';

const router = Router();

router.get('/health', health);

// Next routes go here once the backend scope is defined
// (e.g. POST /contact for a contact form).

export default router;
