import { forwardRef, type HTMLAttributes } from 'react';
import { tv } from 'tailwind-variants';

const diffLine = tv({
  base: ['flex font-mono text-sm'],
  variants: {
    variant: {
      removed: ['bg-diff-removed text-text-secondary'],
      added: ['bg-diff-added text-text-primary'],
      context: ['text-text-tertiary'],
    },
  },
  defaultVariants: {
    variant: 'context',
  },
});

export interface DiffLineProps extends HTMLAttributes<HTMLDivElement> {
  type: 'removed' | 'added' | 'context';
  code: string;
}

export const DiffLine = forwardRef<HTMLDivElement, DiffLineProps>(
  ({ className, type, code, ...props }, ref) => {
    const prefix = {
      removed: '-',
      added: '+',
      context: ' ',
    };

    return (
      <div
        className={diffLine({ variant: type, className })}
        ref={ref}
        {...props}
      >
        <span className="w-4 flex-shrink-0">
          {type === 'removed' && (
            <span className="text-accent-red">{prefix[type]}</span>
          )}
          {type === 'added' && (
            <span className="text-accent-green">{prefix[type]}</span>
          )}
          {type === 'context' && <span>{prefix[type]}</span>}
        </span>
        <span className="flex-1">{code}</span>
      </div>
    );
  }
);

DiffLine.displayName = 'DiffLine';
