/* File: src/controllers/eventController.js */
import Event from "../models/events.js";
import { mapEventsDto } from '../utils/eventsMapper.js';

// export const createEvent = async (req, res) => {
//   try {
//     const eventData = mapEventsDto(req.body);
//     const event = new Event(eventData);
//     await event.save();
//     res.status(201).json(event);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };

export const createEvent = async (req, res) => {
  try {
    const eventData = mapEventsDto(req.body);

    const event = await Event.create(eventData);

    const populatedEvent = await Event.findById(event._id)
      .populate({
        path: "activity",
        model: "Activity",
        select: "name",
      })
      .populate({
        path: "church",
        model: "Church",
        select: "name",
      });

    res.status(201).json(populatedEvent);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getAllEvents = async (req, res) => {
  try {
    const today = new Date();
    const events = await Event.find({
      dateInit: { $gte: today },
    })
      .populate({
        path: "activity",
        model: "Activity",
        select: "name"
      })
      .populate({
        path: "church",
        model: "Church",
        select: "name"
      })
      .sort({ dateInit: 1 });

    res.status(200).json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};
export const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const eventData = mapEventsDto(req.body);

    const updatedEvent = await Event.findByIdAndUpdate(
      id,
      eventData,
      { new: true, runValidators: true } // devuelve actualizado
    );

    if (!updatedEvent) {
      return res.status(404).json({ error: "Evento no encontrado" });
    }

    const populatedEvent = await Event.findById(updatedEvent._id)
      .populate({
        path: "activity",
        model: "Activity",
        select: "name",
      })
      .populate({
        path: "church",
        model: "Church",
        select: "name",
      });

    res.status(200).json(populatedEvent);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

