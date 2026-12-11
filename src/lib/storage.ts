import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

/**
 * Storage multiplataforma.
 * - Nativo: expo-secure-store (criptografado)
 * - Web: localStorage (fallback para preview/protótipo)
 */
export async function getItem(key: string): Promise<string | null> {
  if (Platform.OS === 'web') {
    try {
      return globalThis.localStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  try {
    return await SecureStore.getItemAsync(key);
  } catch {
    return null;
  }
}

export async function setItem(key: string, value: string): Promise<void> {
  if (Platform.OS === 'web') {
    try {
      globalThis.localStorage?.setItem(key, value);
    } catch {
      // ignora falha de storage no web
    }
    return;
  }

  await SecureStore.setItemAsync(key, value);
}

export async function removeItem(key: string): Promise<void> {
  if (Platform.OS === 'web') {
    try {
      globalThis.localStorage?.removeItem(key);
    } catch {
      // ignora falha de storage no web
    }
    return;
  }

  await SecureStore.deleteItemAsync(key);
}
