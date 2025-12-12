import axios from 'axios';

// Porta Backend .NET (conforme launchSettings.json)
export const API_URL = 'http://localhost:5019/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;