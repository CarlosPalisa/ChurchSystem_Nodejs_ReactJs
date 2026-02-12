/* File: src/controllers/userController.js */

import bcrypt from "bcrypt";
import { mapUserDto } from "../utils/userMapper.js";

export const createUser = async (req, res) => {
  try {
    const userData = mapUserDto(req.body);

    // 🔐 Hashear password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(userData.password, saltRounds);

    userData.password = hashedPassword;

    const user = new user(userData);
    await user.save();

    res.status(201).json({
      message: "Usuario creado correctamente"
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


export const getAllUsers = async (req, res) => {
  try {
    const user = await user.find()
      // .populate("User", "name")
      // .populate("church", "name")
      .sort({ createdAt: -1 }); // orden descendente por fecha de creación
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    console.log("PARAMS:", req.params);

    const { id } = req.params;
    console.log("ID:", id);

    const user = await user.findById(id);
    console.log("RESULT:", user);

    if (!user) {
      return res.status(404).json({ message: "Actividad no encontrada" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
