/* File: src/routes/department.js */
import express from 'express';
import { createDepartment, deleteDepartment, getAllDepartment, updateDepartment } from '../controllers/departmentController.js';


const router = express.Router();

router.post('/', createDepartment);

router.get('/', getAllDepartment);

router.put('/:id', updateDepartment);

router.delete('/:id', deleteDepartment);

export default router;