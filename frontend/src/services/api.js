import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('dusk_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('dusk_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const login = (username, password) => {
  const formData = new URLSearchParams();
  formData.append('username', username);
  formData.append('password', password);
  return api.post('/auth/login', formData, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
};

export const register = (email, username, password) =>
  api.post('/auth/register', { email, username, password });

export const getMe = () => api.get('/auth/me');

// Products
export const getProducts = (params) => api.get('/products/', { params });

// Videos
export const getVideos = (params) => api.get('/videos/', { params });
export const getReadyVideos = () => api.get('/videos/ready');
export const getVideo = (id) => api.get(`/videos/${id}`);

// Trends
export const getTrends = (params) => api.get('/trends/', { params });

// Pipeline
export const runPipeline = () => api.post('/pipeline/run');
export const runProductPipeline = (productId) => api.post(`/pipeline/product/${productId}`);

export default api;
