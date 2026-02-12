/* File: src/routes/miembros.js */
import express from 'express';
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createMiembro, 
    getAllMiembros,
    getMemberById,
    searchMiembros, 
    deleteMemberById, 
    updateMember, 
    updateMemberRoles,
    getMembersByRolesAndActive, 
    getMembersChurchesPastors
} from '../controllers/membersController.js';

const router = express.Router();

// POST /api/miembros
router.post('/', authMiddleware, createMiembro);


// GET /api/members
router.get('/', getAllMiembros);
router.get("/search", searchMiembros);
router.get("/pastors", authMiddleware, getMembersChurchesPastors);
router.get("/leaders", authMiddleware, getMembersByRolesAndActive);
router.get('/:id', getMemberById)



router.put("/:id",authMiddleware, updateMember);
router.patch("/:id/roles", updateMemberRoles)

router.delete('/:id', deleteMemberById )


export default router;

