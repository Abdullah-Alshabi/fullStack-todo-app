import axios from 'axios';

const api = axios.create({ baseURL: '/api' }); 

export const listTasks   = () => api.get('/tasks').then(response => response.data).catch(error => console.log("error",error));
export const getTask     = (id) => api.get(`/tasks/${id}`).then(response => response.data).catch(error => console.log("error",error));
export const addTask     = (data) => api.post('/tasks', data).then(response => response.data).catch(error => console.log("error",error));
export const updateTask  = (id, data) => api.put(`/tasks/${id}`, data).then(response => response.data).catch(error => console.log("error",error));
export const removeTask  = (id) => api.delete(`/tasks/${id}`);
export const searchTasks = (keyword) => api.get('/tasks/search', {params: {keyword} }).then(response => response.data).catch(error => console.log("error",error))

