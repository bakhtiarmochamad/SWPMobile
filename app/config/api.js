// src/services/api.js
import axios from "axios";
import { getToken, removeToken, removeProfile } from "./Storage";

const api = axios.create(); // ⬅ tanpa baseURL

// inject token
api.interceptors.request.use(
  config => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// handle unauthorized
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      removeToken();
      removeProfile();
    }
    return Promise.reject(error);
  }
);

export default api;
