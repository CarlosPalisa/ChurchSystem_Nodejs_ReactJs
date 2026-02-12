import api from '../services'

export const createChurch = async (churchData) => {
  const response = await api.post('/church', churchData);
  return response.data;
};

export const updateChurch = async (id, data) => {
  const response = await api.put(`/church/${id}`, data);
  return response.data;
};

export const getAllChurch = async () => {
  const response = await api.get('/church');
  return response.data;
};
export const deleteChurch = async (id) => {
  const response = await api.delete(`/church/${id}`);
  return response.data;
};
export const getDepartmentsWithChurches = async () => {
  const response = await api.get(`/church/departments/churches`);
  return await response.data;
};
