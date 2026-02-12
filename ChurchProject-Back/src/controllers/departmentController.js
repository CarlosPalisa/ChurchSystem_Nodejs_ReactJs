/* File: src/controllers/departmentController.js */

import Department from '../models/department.js';
import { mapDepartmentDto } from '../utils/departmentMapper.js';

export const createDepartment = async (req, res) => {
  try {
    const departmentData = mapDepartmentDto(req.body);
    const department = new Department(departmentData);
    await department.save();
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getAllDepartment = async (req, res) => {
  try {
    const department = await Department.find()
    .sort({ createdAt: -1 }); 
    res.status(200).json(department);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedDepartment = await Department.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,          
        runValidators: true 
      }
    );

    if (!updatedDepartment) {
      return res.status(404).json({
        message: "Departamento no encontrado",
      });
    }

    res.status(200).json(updatedDepartment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedDepartment = await Department.findByIdAndDelete(id);

    if (!deletedDepartment) {
      return res.status(404).json({
        message: "Departamento no encontrado",
      });
    }

    res.status(200).json({
      message: "Departamento eliminado correctamente",
      department: deletedDepartment,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
