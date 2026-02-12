/* File: src/routes/familyGroups.js */
import express from 'express';
import { createFamilyGroup, getAllFamilyGroup } from '../controllers/familyGroupController.js';

const router = express.Router();

// POST /api/miembros
router.post('/', createFamilyGroup);


// GET /api/members
router.get('/', getAllFamilyGroup);

export default router;