/* File: src/controllers/servicesChurchesController.js */

import FamilyGroup from '../models/familyGroup.js';
import { mapFamilyGroupDto } from '../utils/familyGroupMapper.js';

export const createFamilyGroup = async (req, res) => {
  try {
    const familyGroupData = mapFamilyGroupDto(req.body);
    const familyGroup = new FamilyGroup(familyGroupData);
    await familyGroup.save();
    res.status(201).json(familyGroup);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getAllFamilyGroup = async (req, res) => {
  try {
    const familyGroup = await FamilyGroup.find()
    // .populate({
    //     path: "Miembro",
    //     select: "name"
    //   })
    //   .populate({
    //     path: "Miembro",
    //     select: "lastName"
    //   })
    .sort({ createdAt: -1 }); 
    res.status(200).json(familyGroup);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};