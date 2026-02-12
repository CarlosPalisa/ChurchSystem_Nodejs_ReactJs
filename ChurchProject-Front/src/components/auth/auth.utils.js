export const saveToken = (token) => {
  localStorage.setItem("token", token);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const removeToken = () => {
  localStorage.removeItem("token");
};

export const decodeToken = (token) => {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};

export const isTokenValid = (token) => {
  if (!token) return false;

  const decoded = decodeToken(token);
  if (!decoded?.exp) return false;

  return decoded.exp * 1000 > Date.now();
};
