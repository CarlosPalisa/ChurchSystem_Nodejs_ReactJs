import axios from "axios";
import { getToken, clearAuth } from "../utils/auth/authStorage";

const axiosClient = axios.create({
  baseURL: "http://localhost:4000/api" //import.meta.env.VITE_API_URL,
});

axiosClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      clearAuth();
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
