/* File: src/routes/serviceChurch.js */
import express from 'express';
import { createServiceChurches, deleteServiceChurches, getAllServicesChurches, updateServiceChurches } from '../controllers/servicesChurchesController.js';


const router = express.Router();

router.post('/', createServiceChurches);

router.get('/', getAllServicesChurches);

router.put('/:id', updateServiceChurches);

router.delete('/:id', deleteServiceChurches);

export default router;