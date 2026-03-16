import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import { tv, type VariantProps } from 'tailwind-variants';

const tableRowRoot = tv({
  base: ['flex items-center gap-6 border-b border-border-primary px-4 py-5'],
  variants: {
    variant: {
      default: [],
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface TableRowRootProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof tableRowRoot> {}

export const TableRowRoot = forwardRef<HTMLDivElement, TableRowRootProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <div
        className={tableRowRoot({ variant, className })}
        ref={ref}
        {...props}
      />
    );
  }
);

TableRowRoot.displayName = 'TableRowRoot';

export interface TableRowCellProps extends HTMLAttributes<HTMLDivElement> {
  width?: string;
}

export const TableRowCell = forwardRef<HTMLDivElement, TableRowCellProps>(
  ({ className, width, ...props }, ref) => {
    return <div ref={ref} className={twMerge(width, className)} {...props} />;
  }
);

TableRowCell.displayName = 'TableRowCell';
