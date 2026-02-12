/* File: src/controllers/rolesController.js */
import Roles from '../models/roles.js';
import { mapRolesDto } from '../utils/roleMapper.js';

export const createRole = async (req, res) => {
  try {
    const roleData = mapRolesDto(req.body);
    const role = new Roles(roleData);
    await role.save();
    res.status(201).json(role);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getAllRoles = async (req, res) => {
  try {
    const roles = await Roles.find()
    .sort({ hierarchy: 1 }); // orden ascendente por jeraquia
    res.status(200).json(roles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const updateRole = async (req, res) => {
  try {
    const roleData = mapRolesDto(req.body);

    const roleUpdated = await Roles.findByIdAndUpdate(
      req.params.id,
      roleData,
      { new: true } // devuelve el documento actualizado
    );

    if (!roleUpdated) {
      return res.status(404).json({ error: "Rol no encontrado" });
    }

    res.status(200).json(roleUpdated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const deleteRole = async (req, res) => {
  try {
    const roleDeleted = await Roles.findByIdAndDelete(req.params.id);

    if (!roleDeleted) {
      return res.status(404).json({ error: "Rol no encontrado" });
    }

    res.status(200).json({ message: "Rol eliminado correctamente" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
