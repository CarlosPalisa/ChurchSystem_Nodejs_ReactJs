// Transforma DTO (data del frontend) a entidad para Mongo
export const mapChurchToEntity = (dto) => {
  return {
    name: dto.name,
    town: dto.town,
    pastor: dto.pastor,
    adressAnexoChurch: dto.adressAnexoChurch,
    contact: dto.contact,
    activities: Array.isArray(dto.activities) ? dto.activities : [],
    departments: Array.isArray(dto.departments) ? dto.departments : [],
    services: Array.isArray(dto.services) ? dto.services : []
  };
};

// Transforma entidad de Mongo a DTO para enviar al frontend
export const mapChurchToDTO = (church) => ({
  id: church._id,
  name: church.name,
  town: church.town,
  pastor: church.pastor,
  adressAnexoChurch: church.adressAnexoChurch,
  contact: church.contact,

  activities: church.activities?.map(a => ({
    id: a._id,
    name: a.name
  })) || [],

  departments: church.departments?.map(d => ({
    id: d._id,
    name: d.name
  })) || [],

  services: church.services?.map(s => ({
    id: s._id,
    name: s.name
  })) || []
});
