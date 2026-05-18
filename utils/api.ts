import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 開發時把這裡換成你的ngrok網址
export const BASE_URL = 'https://unequal-dioxide-eatery.ngrok-free.dev';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// 每次打API自動帶Token
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;