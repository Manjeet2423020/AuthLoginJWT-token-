import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Base URL setup
const BASE_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// 2. Request Interceptor: Har request ke sath Token bhejna
api.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error),
);

// 3. Response Interceptor: Agar 401 error aaye to Token Refresh karna
api.interceptors.response.use(
  response => response, // Agar sab sahi hai to data wapas karo
  async error => {
    const originalRequest = error.config;

    // Agar error 401 (Unauthorized) hai aur humne already retry nahi kiya hai
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Mark kardo ki hum retry kar rahe hain

      try {
        // Purana refresh token nikalo
        const refreshToken = await AsyncStorage.getItem('refreshToken');

        // Agar refresh token hi nahi hai, to logout karwana padega (ye logic login screen handle karega)
        if (!refreshToken) return Promise.reject(error);

        // API call to refresh token
        const response = await axios.post(`${BASE_URL}/auth/refresh`, {
          refreshToken: refreshToken,
        });

        // Naya token save karo
        const newAccessToken = response.data.accessToken;
        const newRefreshToken = response.data.refreshToken;

        await AsyncStorage.setItem('accessToken', newAccessToken);
        await AsyncStorage.setItem('refreshToken', newRefreshToken);

        // Original request ke header mein naya token lagao
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // Request dubara bhejo
        return api(originalRequest);
      } catch (refreshError) {
        // Agar refresh bhi fail ho gaya, to user ko logout hona padega
        console.log('Session expired, please login again');
        await AsyncStorage.clear();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);

export default api;
