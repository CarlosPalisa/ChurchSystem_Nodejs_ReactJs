/* File: src/routes/roles.js */
import express from 'express';
import { createRole, getAllRoles ,updateRole , deleteRole } from '../controllers/rolesController.js';

const router = express.Router();

router.post('/', createRole);

router.get('/', getAllRoles);

router.put("/:id", updateRole);

router.delete("/:id", deleteRole);

export default router;