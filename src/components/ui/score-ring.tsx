import { forwardRef, type HTMLAttributes } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

const scoreRing = tv({
  base: ['relative flex items-center justify-center'],
  variants: {
    size: {
      default: 'h-[180px] w-[180px]',
      sm: 'h-[120px] w-[120px]',
      lg: 'h-[240px] w-[240px]',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

export interface ScoreRingProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof scoreRing> {
  score: number;
  maxScore?: number;
  size?: 'sm' | 'default' | 'lg';
}

export const ScoreRing = forwardRef<HTMLDivElement, ScoreRingProps>(
  ({ className, size, score, maxScore = 10, ...props }, ref) => {
    const percentage = Math.min(score / maxScore, 1);
    const strokeWidth = 4;

    const sizeValue = size === 'sm' ? 120 : size === 'lg' ? 240 : 180;
    const radius = (sizeValue - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    return (
      <div className={scoreRing({ size, className })} ref={ref} {...props}>
        <svg
          className="absolute inset-0 -rotate-90"
          width={sizeValue}
          height={sizeValue}
        >
          <circle
            cx={sizeValue / 2}
            cy={sizeValue / 2}
            r={radius}
            fill="none"
            className="stroke-border-primary"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={sizeValue / 2}
            cy={sizeValue / 2}
            r={radius}
            fill="none"
            className="transition-all duration-300"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - percentage)}
            style={{
              stroke:
                score >= 7
                  ? 'var(--color-accent-green)'
                  : score >= 4
                    ? 'var(--color-accent-amber)'
                    : 'var(--color-accent-red)',
              transition: 'stroke-dashoffset 0.5s ease-in-out',
            }}
          />
        </svg>
        <div className="flex flex-col items-center gap-0">
          <span className="font-mono text-5xl font-bold text-text-primary leading-none">
            {score}
          </span>
          <span className="font-mono text-base text-text-tertiary">
            /{maxScore}
          </span>
        </div>
      </div>
    );
  }
);

ScoreRing.displayName = 'ScoreRing';
