import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:27017/api", // change to Render URL in production
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
