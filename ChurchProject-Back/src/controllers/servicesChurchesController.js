/* File: src/controllers/servicesChurchesController.js */
import ServiceChurches from '../models/servicesChurches.js';
import { mapServiceChurchesDto } from '../utils/serviceChurchesMapper.js';

export const createServiceChurches = async (req, res) => {
  try {
    const serviceChurchesData = mapServiceChurchesDto(req.body);
    const service = new ServiceChurches(serviceChurchesData);
    await service.save();
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getAllServicesChurches = async (req, res) => {
  try {
    const service = await ServiceChurches.find().sort({ createdAt: -1 }); 
    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateServiceChurches = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedService = await ServiceChurches.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,          // devuelve el actualizado
        runValidators: true // valida según schema
      }
    );

    if (!updatedService) {
      return res.status(404).json({
        message: "Servicio no encontrado",
      });
    }

    res.status(200).json(updatedService);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteServiceChurches = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedService = await ServiceChurches.findByIdAndDelete(id);

    if (!deletedService) {
      return res.status(404).json({
        message: "Servicio no encontrado",
      });
    }

    res.status(200).json({
      message: "Servicio eliminado correctamente",
      service: deletedService,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
