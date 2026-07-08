import { useMutation } from '@tanstack/react-query';

import { type LoginInput, type SignupInput, type User, userSchema } from './schemas';

// Simula uma chamada de rede.
// Substituir por `fetch`/cliente real quando o backend existir.
const simulateNetwork = <T>(payload: T, delayMs = 600) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(payload), delayMs));

async function signupRequest(input: SignupInput): Promise<User> {
  const response = await simulateNetwork({
    id: `usr_${Date.now()}`,
    nome: input.nome,
    email: input.email,
    cidade: input.cidade,
    nivel: input.nivel,
  });
  return userSchema.parse(response);
}

async function loginRequest(input: LoginInput): Promise<User> {
  const response = await simulateNetwork({
    id: 'usr_demo',
    nome: 'Corredor Demo',
    email: input.email,
    cidade: 'Natal',
    nivel: 'iniciante' as const,
  });
  return userSchema.parse(response);
}

export function useSignup() {
  return useMutation({ mutationFn: signupRequest });
}

export function useLogin() {
  return useMutation({ mutationFn: loginRequest });
}
