/* File: src/controllers/activityController.js */
import Activity from '../models/activity.js';
import { mapActivityDto } from '../utils/activityMapper.js';

export const createActivity = async (req, res) => {
  try {
    const activityData = mapActivityDto(req.body);
    const activity = new Activity(activityData);
    await activity.save();
    res.status(201).json(activity);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getAllActivity = async (req, res) => {
  try {
    const activity = await Activity.find()
      .populate({
        path: "type",
        select: "name",
      })
      .sort({ createdAt: -1 }); // orden descendente por fecha de creación
    res.status(200).json(activity);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getActivityById = async (req, res) => {
  try {
    console.log("PARAMS:", req.params);

    const { id } = req.params;
    console.log("ID:", id);

    const activity = await Activity.findById(id);
    console.log("RESULT:", activity);

    if (!activity) {
      return res.status(404).json({ message: "Actividad no encontrada" });
    }

    res.status(200).json(activity);
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

export const updateActivity = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedActivity = await Activity.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true } // devuelve el actualizado
    )
      .populate({
        path: "type",
        select: "name",
      });

    if (!updatedActivity) {
      return res.status(404).json({ message: "Actividad no encontrada" });
    }

    res.status(200).json(updatedActivity);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteActivity = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedActivity = await Activity.findByIdAndDelete(id);

    if (!deletedActivity) {
      return res.status(404).json({ message: "Actividad no encontrada" });
    }

    res.status(200).json({
      message: "Actividad eliminada correctamente",
      activity: deletedActivity,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



