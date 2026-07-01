import axios from "axios";

// Backend ka base URL - server.js me PORT=5000 set hai
// Backend ab do route groups deta hai: /api/auth (signup/login/otp) aur /api/users (profile/CRUD)
// Isliye baseURL sirf "/api" tak rakha, aur har call me "/auth/..." ya "/users/..." likhenge
const BASE_URL = "http://localhost:5000/api";

// Ek axios instance banaya taaki baar baar poora URL na likhna pade
const api = axios.create({
  baseURL: BASE_URL,
});

// Request interceptor: har request bhejne se pehle ye function chalta hai.
// Isme hum localStorage se accessToken nikal kar request ke header me daal denge,
// taaki protected routes (jaise /users/profile) call ho sakein.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: agar accessToken expire ho gaya (401) to refreshToken se
// naya accessToken lene ki koshish karo, aur original request dobara bhejo.
let isRefreshing = false;
let pendingQueue = [];

const processQueue = (error, token = null) => {
  pendingQueue.forEach((p) => {
    if (error) p.reject(error);
    else p.resolve(token);
  });
  pendingQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Sirf 401 par hi retry karo, aur ek hi request ko baar baar retry mat karo
    if (error.response?.status === 401 && !originalRequest._retry) {
      const refreshToken = localStorage.getItem("refreshToken");

      // Agar refreshToken hi nahi hai to seedha reject kar do (user ko login pe bhejna hoga)
      if (!refreshToken) {
        return Promise.reject(error);
      }

      if (isRefreshing) {
        // Pehle se koi refresh chal raha hai, to is request ko queue me daal do
        return new Promise((resolve, reject) => {
          pendingQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const res = await axios.post(`${BASE_URL}/auth/regenerate-token`, {
          refreshToken,
        });
        const newAccessToken = res.data.accessToken;

        localStorage.setItem("accessToken", newAccessToken);
        processQueue(null, newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        // Refresh bhi fail ho gaya - user ko logout state me bhej do
        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export default api;
