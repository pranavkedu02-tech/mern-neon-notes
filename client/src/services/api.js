import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://mern-neon-notes-api.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);

export const getNotes = (view = 'active') => api.get(`/notes?view=${view}`);
export const getTrashNotes = () => api.get('/notes/trash');

export const createNote = (data) => api.post('/notes', data);
export const updateNote = (id, data) => api.put(`/notes/${id}`, data);

export const togglePinNote = (id) => api.patch(`/notes/${id}/pin`);
export const toggleArchiveNote = (id) => api.patch(`/notes/${id}/archive`);
export const moveNoteToTrash = (id) => api.patch(`/notes/${id}/trash`);
export const restoreNote = (id) => api.patch(`/notes/${id}/restore`);
export const permanentlyDeleteNote = (id) =>
  api.delete(`/notes/${id}/permanent`);

export default api;