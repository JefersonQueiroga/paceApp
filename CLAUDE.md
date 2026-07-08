# PaceApp — instruções para o Claude Code

App social de corrida de rua construído com Expo. Este projeto é uma **referência de qualidade** para ensino de DDM no IFRN — priorize código legível e didático sobre "cleverness".

## Stack

- **Runtime**: Expo 57, React Native 0.86, React 19.2
- **Roteamento**: Expo Router (file-based, `src/app/`)
- **Estilo**: Uniwind + Tailwind + tailwind-variants + tailwind-merge
- **Componentes**: HeroUI Native (`heroui-native`)
- **Ícones**: `@expo/vector-icons` (Ionicons, MaterialCommunityIcons)
- **State global**: Zustand + `@react-native-async-storage/async-storage` (persist) — trocar por `react-native-mmkv` quando app crescer
- **Server state**: TanStack Query v5
- **Forms**: React Hook Form + Zod
- **Fontes**: Quicksand (títulos), Be Vietnam Pro (corpo) — carregadas no `_layout.tsx` raiz
- **Lint/format**: ESLint (`eslint-config-expo`) + Prettier
- **Git hooks**: Lefthook + commitlint (Conventional Commits)
- **Testes**: Jest apenas para `src/lib/` e `src/features/*/schemas.ts` (utilitários e Zod)

## Comandos

```bash
npm start              # inicia o Metro
npm run ios            # abre no simulador iOS
npm run android        # abre no emulador Android
npm run lint           # ESLint (via expo lint)
npm run format         # Prettier --write
npm run format:check   # Prettier --check
npm test               # Jest (utils + schemas)
npx tsc --noEmit       # typecheck
```

Deploy alvo: **Android + iOS**. Não portar para web.

## Estrutura de pastas

```
src/
  app/                 # Expo Router: cada arquivo é uma rota, thin re-export da tela
    (auth)/            # grupo de rotas de autenticação
    _layout.tsx        # layout raiz (fontes, providers)
  features/<nome>/     # tudo relacionado a uma feature vive junto
    screens/           # <nome>-screen.tsx
    components/        # componentes locais da feature
    api.ts             # funções de fetch (por enquanto mockadas) + hooks TanStack Query
    schemas.ts         # Zod schemas
    use-<nome>-store.ts # Zustand store (se necessário)
  components/ui/       # primitivos do design system compartilhados
  constants/
    theme.ts           # tokens do design system (Palette, Radius, FontFamily, Spacing)
  lib/                 # utilitários puros, cliente HTTP, storage, query client
  hooks/               # hooks cross-cutting
docs/                  # gitignored — protótipo em docs/prototype/extracted/
```

## Convenções

### Nomeação

- **Arquivos**: `kebab-case.tsx` (ex: `welcome-screen.tsx`, `run-card.tsx`)
- **Telas**: sempre com sufixo `-screen.tsx`
- **Stores Zustand**: `use-<nome>-store.ts` exportando `use<Nome>Store`
- **Componentes React**: `PascalCase` na exportação
- **Rotas em `src/app/`**: mínimas — apenas re-exportam a tela da feature.

### Imports

- Alias `@/*` aponta para `src/*` — sempre use ele em vez de `../../`
- **Sem barrel exports** (`index.ts` re-exportando outros arquivos) — quebra o Fast Refresh e polui a árvore.

### Design system

- **Nunca hardcode** cores, radii, spacing ou fontes nas telas. Sempre importe de `@/constants/theme`:
  ```tsx
  import { Palette, Radius, FontFamily, Spacing } from '@/constants/theme';
  ```
- Se uma cor/valor do protótipo não existe no `theme.ts`, adicione ao token primeiro, depois use.
- Fontes: use `FontFamily.heading` etc, nunca strings literais como `'Quicksand_700Bold'`.

### Componentes

- Prefira componentes do `heroui-native` (Button, Input, TextField, TagGroup, Label) quando existirem.
- Para estilo, use `StyleSheet.create` no fim do arquivo. Uniwind (className) é aceitável em componentes primitivos do design system.
- Componentes de tela devem ser "burros" quando possível: consomem dados via hooks (`useQuery`, store), delegam ação para funções nomeadas.

### Camada de dados

- **Toda chamada de rede** vai por `TanStack Query` — hooks tipo `useSignup()`, `useRuns()` em `features/<x>/api.ts`.
- API está **mockada** por enquanto: funções em `api.ts` retornam `Promise` com `setTimeout` para simular latência. Não usar MSW.
- **Validação**: input do usuário e resposta da API validados com **Zod** (`schemas.ts`).
- **Formulários**: React Hook Form + `zodResolver`.

### Estado

- Estado só desta tela → `useState`.
- Estado global persistente (usuário logado, tema) → **Zustand + persist + AsyncStorage** (via `@/lib/storage`).
- Estado do servidor → **TanStack Query** (não duplique em Zustand).

## Protótipo de referência

O design vem de um protótipo do Claude Design em `docs/prototype/extracted/`:

- **Especificação completa**: `docs/prototype/extracted/uploads/stitch_pace_social_running_app/pace_brazilian_street_running_system/DESIGN.md`
- **HTML/CSS por tela**: `docs/prototype/extracted/uploads/stitch_pace_social_running_app/<screen>/code.html`
- **Screenshot por tela**: `.../<screen>/screen.png`

Ao portar uma tela, sempre leia `code.html` + `screen.png` da tela correspondente antes de escrever código.

## Rotinas de qualidade

- Sempre rode `npx tsc --noEmit` após mudanças grandes em tipos.
- `npm run lint` e `npm run format:check` são verificados no `pre-commit`.
- Commits seguem **Conventional Commits** (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`).

## O que evitar

- Não sugerir migração para Biome, pnpm, Vitest ou outras ferramentas modernas sem perguntar — a stack foi escolhida para ser familiar aos alunos.
- Não adicionar bibliotecas de teste para componentes/E2E (RNTL, Detox, Maestro) — escopo intencional é mínimo.
- Não criar arquivos `index.ts` de barrel export.
- Não adicionar comentários que só descrevem o que o código faz. Comentários existem para explicar o **porquê**.
- Não misturar preocupações: rotas em `src/app/` não contêm lógica, telas em `src/features/*/screens/` não fazem fetch direto (usar `api.ts`).

## Preferências pessoais

Preferências que não afetam os alunos (atalhos, comandos favoritos) ficam em `CLAUDE.local.md` (gitignored).
