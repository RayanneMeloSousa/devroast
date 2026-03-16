'use client';

import { type ButtonHTMLAttributes, useState } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

const toggle = tv({
  base: [
    'inline-flex items-center justify-center font-mono text-sm',
    'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-green',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  variants: {
    variant: {
      default: ['bg-border-primary', 'data-[state=checked]:bg-accent-green'],
    },
    size: {
      default: 'h-[22px] w-[40px] rounded-full p-[3px]',
      sm: 'h-[18px] w-[32px] rounded-full p-[2px]',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

export interface ToggleProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof toggle> {
  defaultChecked?: boolean;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export function Toggle({
  className,
  variant,
  size = 'default',
  defaultChecked = false,
  checked: checkedProp,
  onCheckedChange,
  ...props
}: ToggleProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checkedProp !== undefined;
  const isChecked = isControlled ? checkedProp : internalChecked;

  const handleClick = () => {
    const newValue = !isChecked;
    if (!isControlled) {
      setInternalChecked(newValue);
    }
    onCheckedChange?.(newValue);
  };

  const knobTranslate = size === 'sm' ? 'translateX(12px)' : 'translateX(18px)';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isChecked}
      data-state={isChecked ? 'checked' : 'unchecked'}
      className={toggle({ variant, size, className })}
      onClick={handleClick}
      {...props}
    >
      <span
        className="pointer-events-none block h-4 w-4 rounded-full bg-white transition-transform duration-200 ease-out"
        style={{
          transform: isChecked ? knobTranslate : 'translateX(0)',
        }}
      />
    </button>
  );
}
