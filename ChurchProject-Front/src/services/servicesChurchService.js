import api from '../services'

export const createServiceChurches = async (serviceChurches) => {
  const response = await api.post('/services', serviceChurches);
  return response.data;
};
export const getAllServicesChurches = async () => {
  const response = await api.get('/services');
  return response.data;
};
export const updateServiceChurches = async (id, data) => {
  const response = await api.put(`/services/${id}`, data);
  return response.data;
};
export const deleteServiceChurches = async (id) => {
  const response = await api.delete(`/services/${id}`);
  return response.data;
};
