import { isAxiosError } from 'axios';
import api from '@/lib/api';
import { getItem, removeItem, setItem } from '@/lib/storage';

type LoginResponse = {
  accessToken: string;
};

const TOKEN_KEY = 'accessToken';
const DEMO_TOKEN = 'demo-session';
// Evita esperar o timeout completo quando a API não está acessível no modo demonstração.
const AUTH_TIMEOUT = 6000;

/** Sem resposta da API = ambiente de demonstração local. */
function isOfflineError(error: unknown) {
  return isAxiosError(error) && !error.response;
}

export async function login(email: string, password: string) {
  try {
    const { data } = await api.post<LoginResponse>(
      '/auth/login',
      {
        email: email.trim().toLowerCase(),
        password,
      },
      { timeout: AUTH_TIMEOUT },
    );

    await setItem(TOKEN_KEY, data.accessToken);
    return data;
  } catch (error) {
    if (!isOfflineError(error)) throw error;

    // Protótipo com dados locais: permite explorar o app sem a API disponível.
    await setItem(TOKEN_KEY, DEMO_TOKEN);
    return { accessToken: DEMO_TOKEN };
  }
}

export async function register(name: string, email: string, password: string) {
  try {
    const { data } = await api.post(
      '/users',
      {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      },
      { timeout: AUTH_TIMEOUT },
    );

    return data;
  } catch (error) {
    if (!isOfflineError(error)) throw error;

    // Protótipo com dados locais: simula o cadastro quando a API não responde.
    return { name: name.trim(), email: email.trim().toLowerCase() };
  }
}

export async function getToken() {
  return getItem(TOKEN_KEY);
}

export async function logout() {
  await removeItem(TOKEN_KEY);
}
