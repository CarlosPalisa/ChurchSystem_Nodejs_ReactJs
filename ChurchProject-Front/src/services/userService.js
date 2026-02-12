/**
 * File: userServices.js 
 */

import api from '../services'

export const createUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};
