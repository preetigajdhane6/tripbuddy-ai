import axios from "axios";
import { store } from "@/store";
import { logout, setTokens } from "@/store/authSlice";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export const api = axios.create({ baseURL: API_URL });

// Attach access token to every request.
api.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Transparently refresh the access token on a 401, then retry once.
let refreshing = false;
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const refreshToken = store.getState().auth.refreshToken;

    if (error.response?.status === 401 && refreshToken && !original._retry && !refreshing) {
      original._retry = true;
      refreshing = true;
      try {
        const { data } = await axios.post(`${API_URL}/auth/refresh`, { refreshToken });
        store.dispatch(setTokens(data.data));
        original.headers.Authorization = `Bearer ${data.data.accessToken}`;
        return api(original);
      } catch {
        store.dispatch(logout());
      } finally {
        refreshing = false;
      }
    }
    return Promise.reject(error);
  }
);
