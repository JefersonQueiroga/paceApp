import { QueryClient } from '@tanstack/react-query';

// Defaults conservadores para um app mobile:
// - staleTime 30s evita refetch imediato ao voltar de background em telas com dados frescos.
// - retry 2 protege contra falhas de rede transitórias sem travar a UI.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
