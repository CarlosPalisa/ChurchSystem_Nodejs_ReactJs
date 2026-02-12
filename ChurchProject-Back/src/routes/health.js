/* File: src/routes/health.js */
import { Router } from 'express';
const router = Router();
router.get('/', (req, res) => res.json({ status: 'ok', env: process.env.NODE_ENV || 'dev' }));
export default router;