import type { HTMLAttributes } from 'react';
import { codeToHtml } from 'shiki';
import { twMerge } from 'tailwind-merge';

export interface CodeBlockRootProps extends HTMLAttributes<HTMLDivElement> {}

export function CodeBlockRoot({
  className,
  children,
  ...props
}: CodeBlockRootProps) {
  return (
    <div
      className={twMerge(
        'flex flex-col rounded-none border border-border-primary bg-bg-input',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface CodeBlockHeaderProps extends HTMLAttributes<HTMLDivElement> {
  lang?: string;
}

export function CodeBlockHeader({
  className,
  lang = 'javascript',
  ...props
}: CodeBlockHeaderProps) {
  return (
    <div
      className={twMerge(
        'flex items-center gap-3 border-b border-border-primary px-4 py-2',
        className
      )}
      {...props}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-accent-red" />
      <span className="h-2.5 w-2.5 rounded-full bg-accent-amber" />
      <span className="h-2.5 w-2.5 rounded-full bg-accent-green" />
      <div className="flex-1" />
      <span className="font-mono text-xs text-text-tertiary">{lang}</span>
    </div>
  );
}

export interface CodeBlockContentProps extends HTMLAttributes<HTMLDivElement> {
  code: string;
  lang?: string;
}

export async function CodeBlockContent({
  className,
  code,
  lang = 'javascript',
  ...props
}: CodeBlockContentProps) {
  const html = await codeToHtml(code.trim(), {
    lang,
    theme: 'vesper',
  });

  return (
    <div
      className={twMerge('overflow-x-auto p-3 font-mono text-sm', className)}
      dangerouslySetInnerHTML={{ __html: html }}
      {...props}
    />
  );
}
