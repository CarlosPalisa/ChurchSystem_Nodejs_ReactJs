import api from '../services'

export const createActivity = async (activityData) => {
  const response = await api.post('/activities', activityData);
  return response.data;
};
export const getAllActivity = async () => {
  const response = await api.get('/activities');
  return response.data;
};
export const getActivityById = async (id) => {
  const response = await api.get(`/api/activities/${id}`);
  return response.json();
};
export const updateActivity = async (id, data) => {
  const response = await api.put(`/activities/${id}`, data);
  return response.data;
};
export const deleteActivity = async (id) => {
  const response = await api.delete(`/activities/${id}`);
  return response.data;
};
