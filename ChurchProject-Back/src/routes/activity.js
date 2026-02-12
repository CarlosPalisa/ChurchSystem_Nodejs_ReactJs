/* File: src/routes/activity.js */
import express from 'express';
import { createActivity, 
    getAllActivity, 
    getActivityById, 
    updateActivity, 
    deleteActivity } from '../controllers/activityController.js';


const router = express.Router();

router.post('/', createActivity);

router.get('/', getAllActivity);
router.get("/:id", getActivityById);

router.put("/:id", updateActivity);

router.delete("/:id", deleteActivity);

export default router;