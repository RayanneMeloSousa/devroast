'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

export interface CodeEditorRootProps extends HTMLAttributes<HTMLDivElement> {}

export function CodeEditorRoot({
  className,
  children,
  ...props
}: CodeEditorRootProps) {
  return (
    <div
      className={twMerge(
        'flex flex-col rounded-none border border-border-primary bg-bg-input max-w-[780px] w-full',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface CodeEditorHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export function CodeEditorHeader({
  className,
  ...props
}: CodeEditorHeaderProps) {
  return (
    <div
      className={twMerge(
        'flex items-center gap-3 border-b border-border-primary px-4 h-10',
        className
      )}
      {...props}
    >
      <span className="h-3 w-3 rounded-full bg-accent-red" />
      <span className="h-3 w-3 rounded-full bg-accent-amber" />
      <span className="h-3 w-3 rounded-full bg-accent-green" />
    </div>
  );
}

export interface CodeEditorBodyProps extends HTMLAttributes<HTMLDivElement> {}

export function CodeEditorBody({
  className,
  children,
  ...props
}: CodeEditorBodyProps) {
  return (
    <div className={twMerge('flex', className)} {...props}>
      {children}
    </div>
  );
}

export interface CodeEditorLineNumbersProps
  extends HTMLAttributes<HTMLDivElement> {
  count?: number;
}

export function CodeEditorLineNumbers({
  className,
  count = 10,
  ...props
}: CodeEditorLineNumbersProps) {
  const lines = Array.from({ length: count }, (_, i) => i + 1);

  return (
    <div
      className={twMerge(
        'flex flex-col gap-3 border-r border-border-primary bg-bg-surface px-3 py-3 text-right',
        className
      )}
      {...props}
    >
      {lines.map((num) => (
        <span
          key={num}
          className="font-mono text-xs text-text-tertiary leading-5"
        >
          {num}
        </span>
      ))}
    </div>
  );
}

export interface CodeEditorTextareaProps {
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export const CodeEditorTextarea = forwardRef<
  HTMLTextAreaElement,
  CodeEditorTextareaProps
>(({ className, value, onChange, ...props }, ref) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={twMerge('flex-1 p-3', className)}>
      <textarea
        ref={ref}
        className="w-full h-[180px] bg-transparent font-mono text-sm text-text-primary resize-none focus:outline-none leading-5"
        placeholder="// paste your code here..."
        spellCheck={false}
        value={value}
        onChange={handleChange}
        {...props}
      />
    </div>
  );
});

CodeEditorTextarea.displayName = 'CodeEditorTextarea';
