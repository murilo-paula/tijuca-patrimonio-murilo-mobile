import { create, isAxiosError } from 'axios';
import { getItem } from '@/lib/storage';

const api = create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(async (config) => {
  const token = await getItem('accessToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export function getApiErrorMessage(err: unknown, fallback: string) {
  if (isAxiosError(err)) {
    const message = err.response?.data?.message;

    if (Array.isArray(message)) return message.join('\n');
    if (typeof message === 'string' && message.trim()) return message;

    if (err.request && !err.response) {
      return 'Sem resposta do servidor. Verifique a API e a URL (EXPO_PUBLIC_API_URL).';
    }

    return err.message || fallback;
  }

  if (err instanceof Error) return err.message;
  return fallback;
}

export default api;
