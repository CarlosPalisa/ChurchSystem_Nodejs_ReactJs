import api from '../services'

export const createFamilyGroup = async (familyData) => {
  const response = await api.post('/family', familyData);
  return response.data;
};
export const getAllFamilyGroups = async () => {
  const response = await api.get('/family');
  return response.data;
};