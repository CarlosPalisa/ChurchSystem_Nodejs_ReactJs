import api from '../services'

export const createEvent = async (activityData) => {
  const response = await api.post('/event', activityData);
  return response.data;
};
export const getAllEvents = async () => {
  const response = await api.get('/event');
  return response.data;
};
export const updateEvent = async (id, data) => {
  const res = await api.put(`/event/${id}`, data);
  return res.data;
};
