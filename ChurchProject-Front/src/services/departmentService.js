import api from '../services'

export const createDepartment = async (departmentData) => {
  const response = await api.post('/department', departmentData);
  return response.data;
};
export const getAllDepartments = async () => {
  const response = await api.get('/department');
  return response.data;
};
export const updateDepartment = async (id, data) => {
  const response = await api.put(`/department/${id}`, data);
  return response.data;
};
export const deleteDepartment = async (id) => {
  const response = await api.delete(`/department/${id}`);
  return response.data;
};
