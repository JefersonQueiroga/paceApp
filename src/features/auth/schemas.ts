import { z } from 'zod';

export const nivelCorridaSchema = z.enum(['iniciante', 'intermediario', 'avancado']);
export type NivelCorrida = z.infer<typeof nivelCorridaSchema>;

export const signupSchema = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome completo.').max(80, 'Nome muito longo.'),
  email: z.string().trim().toLowerCase().email('E-mail inválido.'),
  senha: z
    .string()
    .min(8, 'A senha precisa ter pelo menos 8 caracteres.')
    .max(72, 'Senha muito longa.'),
  cidade: z.string().trim().min(2, 'Informe sua cidade.'),
  nivel: nivelCorridaSchema,
});

export type SignupInput = z.infer<typeof signupSchema>;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('E-mail inválido.'),
  senha: z.string().min(1, 'Informe sua senha.'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const userSchema = z.object({
  id: z.string(),
  nome: z.string(),
  email: z.string().email(),
  cidade: z.string(),
  nivel: nivelCorridaSchema,
});

export type User = z.infer<typeof userSchema>;
