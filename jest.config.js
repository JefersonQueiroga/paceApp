/**
 * Jest só cobre lógica pura: utilitários (src/lib/) e schemas Zod (src/features/*\/schemas.ts).
 * Testes de componentes/telas/E2E ficam fora do escopo deste projeto.
 */
/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['<rootDir>/src/lib/**/*.test.ts', '<rootDir>/src/features/*/*.test.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  clearMocks: true,
};
