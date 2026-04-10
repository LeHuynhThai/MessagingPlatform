import axios from 'axios'

// Axios instance — base URL configured via VITE_API_BASE_URL env variable
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:7064',
})

// Attach Bearer token from localStorage on every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
