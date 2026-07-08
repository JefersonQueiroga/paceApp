import { describe, expect, it } from '@jest/globals';

import { loginSchema, signupSchema } from './schemas';

describe('signupSchema', () => {
  const validInput = {
    nome: 'Ana Corredora',
    email: 'ANA@Example.COM',
    senha: 'senhaforte123',
    cidade: 'Natal',
    nivel: 'iniciante' as const,
  };

  it('normaliza email para minúsculas e sem espaços', () => {
    const parsed = signupSchema.parse({ ...validInput, email: '  ANA@example.com  ' });
    expect(parsed.email).toBe('ana@example.com');
  });

  it('rejeita senha com menos de 8 caracteres', () => {
    const result = signupSchema.safeParse({ ...validInput, senha: '1234567' });
    expect(result.success).toBe(false);
  });

  it('rejeita email inválido', () => {
    const result = signupSchema.safeParse({ ...validInput, email: 'sem-arroba' });
    expect(result.success).toBe(false);
  });

  it('rejeita nível fora do enum', () => {
    const result = signupSchema.safeParse({ ...validInput, nivel: 'expert' });
    expect(result.success).toBe(false);
  });
});

describe('loginSchema', () => {
  it('exige email e senha não vazia', () => {
    const empty = loginSchema.safeParse({ email: '', senha: '' });
    expect(empty.success).toBe(false);
  });
});
