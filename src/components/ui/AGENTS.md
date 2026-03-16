# Padrões de Componentes UI

## Configuração de Fontes

No `src/app/globals.css`, defina as fontes padrão no `@theme`:

```css
@theme inline {
  --font-sans: ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}
```

- Use `font-sans` (padrão) para texto tradicional
- Use `font-mono` para código/componentes que precisam de fonte monospaced

## Estrutura de Arquivos

```
src/components/ui/
├── button.tsx      # Componente
├── button.test.tsx # Testes (opcional)
└── index.ts        # Exports
```

## Regras de Implementação

### 1. Named Exports
Sempre use named exports, nunca default exports.

```tsx
// ✅ Correto
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(...);

// ❌ Errado
export default function Button() {}
```

### 2. Extender Propriedades Nativas
Use `type ComponentNameProps` que estende as propriedades nativas do elemento HTML.

```tsx
export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  // propriedades adicionais
}
```

### 3. Variantes com tailwind-variants
Use `tailwind-variants` para criar variantes. NÃO use `twMerge` - passe `className` diretamente na função do variant.

```tsx
const buttonVariants = tv({
  base: 'classes base compartilhadas',
  variants: {
    variant: {
      primary: 'classes para variant primary',
      secondary: 'classes para variant secondary',
    },
    size: {
      sm: 'classes para size sm',
      lg: 'classes para size lg',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'default',
  },
});

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  },
);
```

### 4. forwardRef
Sempre use `forwardRef` para permitir referências ao elemento DOM.

```tsx
export const Component = forwardRef<HTMLButtonElement, ComponentProps>(
  ({ className, ...props }, ref) => {
    return <button ref={ref} className={...} {...props} />;
  },
);

Component.displayName = 'Component';
```

### 5. Índice de Exports
Crie um `index.ts` que re-exporta todos os componentes.

```tsx
export { Button, type ButtonProps } from './button';
```

## Página de Exemplos

Crie uma página em `src/app/components/page.tsx` para visualizar todos os componentes com suas variantes.
