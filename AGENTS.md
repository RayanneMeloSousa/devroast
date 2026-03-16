# devroast - Padrões do Projeto

## UI Components

- Localização: `src/components/ui/`
- Padrão: **Composition** (sub-componentes em vez de props)
- Biblioteca: **tailwind-variants** + **tailwind-merge**
- Fonte: JetBrains Mono (`font-mono`)

## Estrutura de Componente

```tsx
// Composição ao invés de props
<ComponentRoot>
  <ComponentHeader />
  <ComponentContent />
</ComponentRoot>
```

## Exports

- Sempre usar **named exports**
- `index.ts` com re-exports

## Variáveis CSS

- Usar classes Tailwind: `bg-accent-green`, `text-text-primary`, etc.
- Definidas em `src/app/globals.css` → `@theme inline`

## Server vs Client

- Componentes com interação: `'use client'`
- CodeBlock: async (server component com shiki)

## Arquitetura

- `src/components/ui/` - Primitivos reusáveis
- `src/components/` - Componentes de feature
- `src/app/` - Rotas Next.js
