import * as SecureStore from 'expo-secure-store';
import api from '@/lib/api';

type LoginResponse = {
  accessToken: string;
};

const TOKEN_KEY = 'accessToken';

export async function login(email: string, password: string) {
  const { data } = await api.post<LoginResponse>('/auth/login', {
    email: email.trim().toLowerCase(),
    password,
  });

  await SecureStore.setItemAsync(TOKEN_KEY, data.accessToken);
  return data;
}

export async function getToken() {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function logout() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}