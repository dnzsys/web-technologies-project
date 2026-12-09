import axios from "axios";

export const TOKEN_KEY = "token";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) {
      return "Sunucuya ulaşılamadı.";
    }
    if (err.response.status === 401) {
      return "Giriş yapmalısınız.";
    }
    if (err.response.status === 403) {
      return "Bu etkinlik size ait değil.";
    }
    if (err.response.status === 404) {
      return "Kayıt bulunamadı.";
    }
    const serverMessage = err.response.data?.error?.message;
    if (typeof serverMessage === "string" && serverMessage.trim() !== "") {
      return serverMessage;
    }
  }
  return "Beklenmeyen bir hata oluştu.";
}
