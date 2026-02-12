import api from '../services'

//  Crear miembro
export const createMember = async (memberData) => {
  const response = await api.post("/members", memberData);
  return response.data;
};

//  Obtener todos los miembros
export const getAllMembers = async () => {
  const response = await api.get("/members");
  return response.data;
};

//  Obtener miembro por ID
export const getMemberById = async (id) => {
  if (!id) throw new Error("ID de miembro requerido");

  const response = await api.get(`/members/${id}`);
  return response.data;
};

//  Buscar miembro
export const getMemberBySearch = async (data) => {
  const response = await api.get("/members/search", {
    params: { q: data },
  });

  return response.data;
};

//  Obtener líderes
export const getMembersLeaders = async () => {
  const response = await api.get("/members/leaders");
  return response.data;
};
//  Obtener pastores
export const getMembersChurchesPastors = async () => {
  const response = await api.get("/members/pastors");
  return response.data;
};
//  Actualizar miembro
export const updateMember = async (id, data) => {
  if (!id) throw new Error("ID requerido para actualizar miembro");

  const response = await api.put(`/members/${id}`, data);
  return response.data;
};

//  Actualizar roles (PATCH)
export const patchMemberRoles = async (id, roles) => {
  if (!id) throw new Error("ID requerido");

  const response = await api.patch(`/members/${id}/roles`, { roles });
  return response.data;
};

//  Eliminar miembro
export const deleteMember = async (id) => {
  if (!id) throw new Error("ID requerido para eliminar miembro");

  const response = await api.delete(`/members/${id}`);
  return response.data;
};
