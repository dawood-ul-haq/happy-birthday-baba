import { Router } from 'express';
import { birthday } from '../config/birthday.js';

const router = Router();

router.get('/health', (_request, response) => {
  response.json({ status: 'ok' });
});

router.get('/birthday', (_request, response) => {
  response.json(birthday);
});

export default router;
