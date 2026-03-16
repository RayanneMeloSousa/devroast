import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

const button = tv({
  base: [
    'inline-flex items-center justify-center font-mono font-medium',
    'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-green',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  variants: {
    variant: {
      primary: [
        'bg-accent-green text-bg-page',
        'hover:bg-accent-green/90',
      ],
      secondary: [
        'bg-transparent border border-border-primary text-text-primary',
        'hover:bg-border-primary/50',
      ],
      link: [
        'bg-transparent border border-border-primary text-text-secondary',
        'hover:text-text-primary',
      ],
      destructive: [
        'bg-accent-red text-white',
        'hover:bg-accent-red/90',
      ],
    },
    size: {
      default: 'px-6 py-2.5 text-[13px]',
      sm: 'px-4 py-2 text-xs',
      lg: 'px-8 py-3 text-sm',
      icon: 'p-2.5',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'default',
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={button({ variant, size, className })}
        ref={ref}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
