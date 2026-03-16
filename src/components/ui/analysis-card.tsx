import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import { tv, type VariantProps } from 'tailwind-variants';

const analysisCardRoot = tv({
  base: [
    'flex flex-col gap-3 rounded-none border border-border-primary bg-bg-page p-5',
  ],
  variants: {
    variant: {
      default: [],
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface AnalysisCardRootProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof analysisCardRoot> {}

export const AnalysisCardRoot = forwardRef<
  HTMLDivElement,
  AnalysisCardRootProps
>(({ className, variant, ...props }, ref) => {
  return (
    <div
      className={twMerge(analysisCardRoot({ variant, className }))}
      ref={ref}
      {...props}
    />
  );
});

AnalysisCardRoot.displayName = 'AnalysisCardRoot';

const analysisCardHeader = tv({
  base: ['flex items-center gap-2'],
  variants: {
    severity: {
      critical: [],
      warning: [],
      good: [],
    },
  },
});

export interface AnalysisCardHeaderProps
  extends HTMLAttributes<HTMLDivElement> {
  severity: 'critical' | 'warning' | 'good';
}

export const AnalysisCardHeader = forwardRef<
  HTMLDivElement,
  AnalysisCardHeaderProps
>(({ className, severity, ...props }, ref) => {
  const severityColors = {
    critical: 'text-accent-red',
    warning: 'text-accent-amber',
    good: 'text-accent-green',
  };

  const severityBgColors = {
    critical: 'bg-accent-red',
    warning: 'bg-accent-amber',
    good: 'bg-accent-green',
  };

  const severityLabels = {
    critical: 'critical',
    warning: 'warning',
    good: 'good',
  };

  return (
    <div ref={ref} {...props}>
      <span
        className={twMerge('h-2 w-2 rounded-full', severityBgColors[severity])}
      />
      <span className={twMerge('font-mono text-xs', severityColors[severity])}>
        {severityLabels[severity]}
      </span>
    </div>
  );
});

AnalysisCardHeader.displayName = 'AnalysisCardHeader';

export interface AnalysisCardTitleProps
  extends HTMLAttributes<HTMLSpanElement> {}

export const AnalysisCardTitle = forwardRef<
  HTMLSpanElement,
  AnalysisCardTitleProps
>(({ className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={twMerge('font-mono text-sm text-text-primary', className)}
      {...props}
    />
  );
});

AnalysisCardTitle.displayName = 'AnalysisCardTitle';

export interface AnalysisCardDescriptionProps
  extends HTMLAttributes<HTMLSpanElement> {}

export const AnalysisCardDescription = forwardRef<
  HTMLSpanElement,
  AnalysisCardDescriptionProps
>(({ className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={twMerge(
        'font-mono text-xs leading-relaxed text-text-secondary',
        className
      )}
      {...props}
    />
  );
});

AnalysisCardDescription.displayName = 'AnalysisCardDescription';
