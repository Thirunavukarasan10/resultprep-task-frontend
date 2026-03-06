import axios from "axios";
import { getToken } from "../utils/auth.js";

const baseURL = import.meta.env.VITE_API_URL;

export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export function registerUser(data) {
  return apiClient.post("/auth/register", data);
}

export function loginUser(data) {
  return apiClient.post("/auth/login", data);
}

// Tasks
export function getTasks() {
  return apiClient.get("/tasks");
}

export function createTask(data) {
  return apiClient.post("/tasks", data);
}

export function updateTask(id, data) {
  return apiClient.put(`/tasks/${id}`, data);
}

export function deleteTask(id) {
  return apiClient.delete(`/tasks/${id}`);
}

