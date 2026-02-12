import api from '../services'

export const createRole = async (roleData) => {
  const response = await api.post('/roles', roleData);
  return response.data;
};
export const getAllRoles = async () => {
  const response = await api.get('/roles');
  return response.data;
};
export const updateRole = async (id, data) => {
  const response = await api.put(`/roles/${id}`, data);
  return response.data;
};
export const deleteRole = async (id) => {
  const response = await api.delete(`/roles/${id}`);
  return response.data;
};