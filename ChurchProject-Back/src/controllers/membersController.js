/* File: src/controllers/miembrosController.js */
import Miembro from '../models/members.js';
import { mapMiembroDto } from '../utils/membersMapper.js';

export const createMiembro = async (req, res) => {
  try {
    const miembroData = mapMiembroDto(req.body);
    miembroData.createdBy = req.user.id;
    const miembro = new Miembro(miembroData);
    await miembro.save();
    res.status(201).json(miembro);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateMiembro = async (req, res) => {
  try {
    // ID del miembro a actualizar
    const { id } = req.params;

    // Mapear datos recibidos del body
    const miembroData = mapMiembroDto(req.body);

    // Guardar quién lo actualizó
    miembroData.updatedBy = req.user.id;

    // Buscar y actualizar
    const miembro = await Miembro.findByIdAndUpdate(
      id,
      miembroData,
      {
        new: true,        // devuelve el documento actualizado
        runValidators: true // aplica validaciones del schema
      }
    );

    // Si no existe
    if (!miembro) {
      return res.status(404).json({ error: "Miembro no encontrado" });
    }

    // Respuesta exitosa
    res.status(200).json(miembro);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


export const getAllMiembros = async (req, res) => {
  try {
    const miembros = await Miembro.find().sort({ createdAt: -1 }); 
    res.status(200).json(miembros);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const getMemberById = async (req, res) => {
  try {
    const { id } = req.params;
    const member = await Miembro.findById(id);
    if (!member) {
      return res.status(404).json({ message: "Miembro no encontrado" });
    }
    res.status(200).json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMembersChurchesPastors = async (req, res) => {
  try {
    const rolesAllowed = ["pastor"];
    const rolesRegex = rolesAllowed.map(
      (role) => new RegExp(`^${role}$`, "i")
    );

    const members = await Miembro.find({
      roles: { $in: rolesRegex },    
      membership: "active",         
    }).sort({ createdAt: -1 });

    if (!members.length) {
      return res.status(404).json({
        message: "No se encontraron pastores",
      });
    }
    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const getMembersByRolesAndActive = async (req, res) => {
  try {
    const rolesAllowed = ["pastor", "lider", "diacono"];
    const rolesRegex = rolesAllowed.map(
      (role) => new RegExp(`^${role}$`, "i")
    );

    const members = await Miembro.find({
      roles: { $in: rolesRegex },    
      membership: "active",         
    }).sort({ createdAt: -1 });

    if (!members.length) {
      return res.status(404).json({
        message: "No se encontraron miembros activos con esos roles",
      });
    }
    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




export const deleteMemberById = async (req, res) => {
  try {
    const { id } = req.params;

    // Buscar y eliminar
    const member = await Miembro.findByIdAndDelete(id);

    if (!member) {
      return res.status(404).json({ message: "Miembro no encontrado" });
    }

    res.status(200).json({
      message: "Miembro eliminado correctamente",
      member,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const searchMiembros = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === "") {
      return res.status(200).json([]);
    }

    const regex = new RegExp(q, "i");

    const miembros = await Miembro.find({
      $or: [
        { name: regex },
        { lastName: regex },
        { dni: regex },
        { phone: regex },
        { birthPlace: regex }
      ]
    })
      .limit(10)
      .sort({ createdAt: -1 });

    // respuesta liviana para autocomplete
    const result = miembros.map((m) => ({
      id: m._id,
      label: `${m.name} ${m.lastName}`,
    }));

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const updateMember = async (req, res) => {
  try {
    const { id } = req.params;

    // Datos nuevos del body
    const miembroData = mapMiembroDto(req.body);

    // Actualizar miembro
    const miembroUpdated = await Miembro.findByIdAndUpdate(
      id,
      miembroData,
      {
        new: true,        // devuelve el actualizado
        runValidators: true, // aplica validaciones del schema
      }
    );

    if (!miembroUpdated) {
      return res.status(404).json({ message: "Miembro no encontrado" });
    }

    res.status(200).json(miembroUpdated);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const updateMemberRoles = async (req, res) => {
  try {
    const { id } = req.params;
    const { roles } = req.body;

    const memberUpdated = await Miembro.findByIdAndUpdate(
      id,
      { roles },
      { new: true } // 🔥 esto es clave
    );

    res.status(200).json(memberUpdated); // 🔥 devolver miembro completo
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



