import axios from 'axios'; 
 
const API = axios.create({ 
  baseURL: 'http://localhost:5000/api', 
}); 
 
API.interceptors.request.use((config) => { 
  const token = localStorage.getItem('token'); 
  if (token) { 
    config.headers.Authorization = `Bearer ${token}`; 
  } 
  return config; 
}); 
 
export const register = (userData) => API.post('/auth/register', userData); 
export const login = (userData) => API.post('/auth/login', userData); 
export const getMe = () => API.get('/auth/me'); 
export const getSkills = (userId) => API.get(`/skills/${userId}`); 
export const createSkill = (data) => API.post('/skills', data); 
export const getProjects = () => API.get('/projects'); 
export const getBlogs = () => API.get('/blogs'); 
export const sendMessage = (data) => API.post('/messages', data); 
 
export default API; 
