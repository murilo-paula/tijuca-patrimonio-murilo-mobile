import { Redirect } from 'expo-router';

/**
 * O aplicativo abre sempre na tela de login (requisito do produto).
 * O token continua armazenado para as chamadas autenticadas da API.
 */
export default function Index() {
  return <Redirect href="/login" />;
}
