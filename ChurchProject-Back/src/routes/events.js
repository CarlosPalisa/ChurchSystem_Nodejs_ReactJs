/* File: src/routes/events.js */
import express from 'express';
import { createEvent, getAllEvents, updateEvent } from '../controllers/eventController.js';


const router = express.Router();

router.post('/', createEvent);

router.get('/', getAllEvents);

router.put("/:id", updateEvent);

export default router;