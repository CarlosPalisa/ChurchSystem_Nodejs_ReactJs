/* File: src/routes/church.js */
import express from 'express';
import { createChurch, deleteChurchById, getAllChurches, getDepartmentsWithChurches, updateChurch } from '../controllers/churchController.js';

const router = express.Router();
router.post('/', createChurch);
router.get('/', getAllChurches);
router.get('/departments/churches', getDepartmentsWithChurches)

router.put("/:id", updateChurch);

router.delete('/:id', deleteChurchById)

export default router;