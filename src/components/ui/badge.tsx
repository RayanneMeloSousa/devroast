import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import { tv, type VariantProps } from 'tailwind-variants';

const badge = tv({
  base: ['inline-flex items-center gap-2 font-mono text-xs'],
  variants: {
    variant: {
      critical: ['text-accent-red'],
      warning: ['text-accent-amber'],
      good: ['text-accent-green'],
      verdict: ['text-accent-red'],
    },
    size: {
      default: 'text-xs',
      lg: 'text-sm',
    },
  },
  defaultVariants: {
    variant: 'critical',
    size: 'default',
  },
});

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badge> {
  label: string;
}

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, label, ...props }, ref) => {
    const dotColor = {
      critical: 'bg-accent-red',
      warning: 'bg-accent-amber',
      good: 'bg-accent-green',
      verdict: 'bg-accent-red',
    };

    return (
      <div
        className={twMerge(badge({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        <span
          className={twMerge(
            'h-2 w-2 rounded-full',
            dotColor[variant || 'critical']
          )}
        />
        <span>{label}</span>
      </div>
    );
  }
);

Badge.displayName = 'Badge';
