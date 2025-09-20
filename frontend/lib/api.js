import axios from 'axios';

const apiClient = axios.create({
  // Use your live Render backend URL
  baseURL: 'https://career-advisor-ai.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
