/* File: src/controllers/churchController.js */
import Church from '../models/church.js'
import { mapChurchToEntity, mapChurchToDTO } from "../utils/churchMapper.js";

// Crear iglesia
export const createChurch = async (req, res) => {
  try {
    const data = mapChurchToEntity(req.body);
    const church = new Church(data);
    await church.save();
    const populatedChurch = await Church.findById(church._id)
      .populate({
        path: "activities",
        select: "name"
      })
      .populate({
        path: "departments",
        select: "name"
      })
      .populate({
        path: "services",
        select: "name"
      });

    res.status(201).json(mapChurchToDTO(populatedChurch));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateChurch = async (req, res) => {
  try {
    const { id } = req.params;
    const data = mapChurchToEntity(req.body);
    const church = await Church.findByIdAndUpdate(
      id,
      data,
      {
        new: true,          
        runValidators: true 
      }
    );
    if (!church) {
      return res.status(404).json({ message: "Iglesia no encontrada" });
    }
    const populatedChurch = await Church.findById(church._id)
      .populate({
        path: "activities",
        select: "name"
      })
      .populate({
        path: "departments",
        select: "name"
      })
      .populate({
        path: "services",
        select: "name"
      });
    res.status(200).json(mapChurchToDTO(populatedChurch));

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const getAllChurches =  async (req, res) => {
  try {
    const churches = await Church.find()
      .populate({
        path: "activities",
        select: "name"
      })
      .populate({
        path: "departments",
        select: "name"
      })
      .populate({
        path: "services",
        select: "name"
      })
      .populate({
  path: "pastor",
  select: "name lastName"
});


    res.json(churches.map(mapChurchToDTO));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteChurchById = async (req, res) => {
  try {
    const { id } = req.params;
    const church = await Church.findByIdAndDelete(id);
    if (!church) {
      return res.status(404).json({ message: "Iglesia no encontrado" });
    }
    res.status(200).json({
      message: "Iglesia eliminado correctamente",
      church,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getDepartmentsWithChurches = async (req, res) => {
  try {
    const result = await Church.aggregate([
      /* 1. Separar el array departments */
      { $unwind: "$departments" },

      /* 2. Agrupar por departamento */
      {
        $group: {
          _id: "$departments",
          churches: {
            $push: {
              id: "$_id",
              name: "$name",
            },
          },
        },
      },

      /* 3. Buscar info del departamento */
      {
        $lookup: {
          from: "departments",
          localField: "_id",
          foreignField: "_id",
          as: "departmentInfo",
        },
      },

      /* 4. Convertir departmentInfo en objeto */
      { $unwind: "$departmentInfo" },

      /* 5. Formato final */
      {
        $project: {
          _id: 0,
          departmentId: "$_id",
          departmentName: "$departmentInfo.name",
          churches: 1,
        },
      },

      /* 6. Orden alfabético */
      { $sort: { departmentName: 1 } },
    ]);

    res.json(result);
  } catch (error) {
    res.status(500).json({
      message: "Error obteniendo departamentos con iglesias",
      error: error.message,
    });
  }
};





