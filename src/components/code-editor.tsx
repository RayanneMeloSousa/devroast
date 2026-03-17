'use client';

import {
  type ChangeEvent,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { codeToHtml } from 'shiki';
import { twMerge } from 'tailwind-merge';

import {
  detectLanguage,
  SUPPORTED_LANGUAGES,
  type SupportedLanguage,
} from '@/lib/detect-language';

export interface CodeEditorRootProps {
  value?: string;
  language?: SupportedLanguage;
  onChange?: (value: string) => void;
  onLanguageChange?: (language: SupportedLanguage) => void;
  className?: string;
}

export function CodeEditorRoot({
  className,
  value = '',
  language = 'javascript',
  onChange,
  onLanguageChange,
}: CodeEditorRootProps) {
  const [currentLanguage, setCurrentLanguage] = useState<
    SupportedLanguage | undefined
  >(undefined);
  const [autoDetected, setAutoDetected] = useState(false);
  const [highlightedHtml, setHighlightedHtml] = useState<string>('');

  const effectiveLanguage = currentLanguage ?? language;

  useEffect(() => {
    // Reset language override when prop changes
    setCurrentLanguage(undefined);
    setAutoDetected(false);
    // eslint-disable-next-line react-hooks/set-state-in-effect
  }, [language]);

  useEffect(() => {
    async function updateHighlight() {
      const lang =
        effectiveLanguage === 'plaintext' ? 'text' : effectiveLanguage;
      const html = await codeToHtml(value || ' ', {
        lang,
        theme: 'vesper',
      });
      setHighlightedHtml(html);
    }
    updateHighlight();
  }, [value, effectiveLanguage]);

  const handleLanguageChange = useCallback(
    (newLanguage: SupportedLanguage) => {
      setCurrentLanguage(newLanguage);
      setAutoDetected(false);
      onLanguageChange?.(newLanguage);
    },
    [onLanguageChange]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      const pastedText = e.clipboardData.getData('text');
      if (pastedText && !autoDetected) {
        const detected = detectLanguage(pastedText);
        if (detected !== 'plaintext') {
          setCurrentLanguage(detected);
          setAutoDetected(true);
          onLanguageChange?.(detected);
        }
      }
    },
    [autoDetected, onLanguageChange]
  );

  const lineCount = useMemo(() => {
    const lines = (value || '').split('\n').length;
    return Math.max(lines, 10);
  }, [value]);

  const handleChange = useCallback(
    (newValue: string) => {
      onChange?.(newValue);
    },
    [onChange]
  );

  const handleScroll = useCallback(() => {
    // TODO: Implement scroll sync between textarea and highlight layer
  }, []);

  return (
    <div
      className={twMerge(
        'flex flex-col rounded-none border border-border-primary bg-bg-input max-w-[780px] w-full',
        className
      )}
    >
      <CodeEditorHeader
        language={effectiveLanguage}
        autoDetected={autoDetected}
        onLanguageChange={handleLanguageChange}
      />
      <CodeEditorBody>
        <CodeEditorLineNumbers count={lineCount} />
        <div className="flex-1 relative overflow-hidden">
          <div
            className="absolute inset-0 overflow-auto p-3 font-mono text-sm leading-5 whitespace-pre-wrap break-words pointer-events-none"
            dangerouslySetInnerHTML={{ __html: highlightedHtml }}
            aria-hidden="true"
          />
          <textarea
            className="absolute inset-0 w-full h-full bg-transparent font-mono text-sm text-transparent resize-none focus:outline-none leading-5 p-3 caret-accent-green"
            placeholder="// paste your code here..."
            spellCheck={false}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            onPaste={handlePaste}
            onScroll={handleScroll}
          />
        </div>
      </CodeEditorBody>
    </div>
  );
}

export interface CodeEditorHeaderProps {
  language?: SupportedLanguage;
  autoDetected?: boolean;
  onLanguageChange?: (language: SupportedLanguage) => void;
  className?: string;
}

export function CodeEditorHeader({
  className,
  language = 'javascript',
  autoDetected = false,
  onLanguageChange,
}: CodeEditorHeaderProps) {
  return (
    <div
      className={twMerge(
        'flex items-center gap-3 border-b border-border-primary px-4 h-10',
        className
      )}
    >
      <span className="h-3 w-3 rounded-full bg-accent-red" />
      <span className="h-3 w-3 rounded-full bg-accent-amber" />
      <span className="h-3 w-3 rounded-full bg-accent-green" />

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        {autoDetected && (
          <span className="text-xs text-text-tertiary italic">
            auto-detected
          </span>
        )}
        <select
          value={language}
          onChange={(e) =>
            onLanguageChange?.(e.target.value as SupportedLanguage)
          }
          className="bg-bg-surface border border-border-primary rounded px-2 py-1 font-mono text-xs text-text-primary focus:outline-none focus:border-border-focus cursor-pointer"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <option key={lang.value} value={lang.value}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export interface CodeEditorBodyProps {
  children?: React.ReactNode;
  className?: string;
}

export function CodeEditorBody({ className, children }: CodeEditorBodyProps) {
  return <div className={twMerge('flex relative', className)}>{children}</div>;
}

export interface CodeEditorLineNumbersProps {
  count?: number;
  className?: string;
}

export function CodeEditorLineNumbers({
  className,
  count = 10,
}: CodeEditorLineNumbersProps) {
  const lines = Array.from({ length: count }, (_, i) => i + 1);

  return (
    <div
      className={twMerge(
        'flex flex-col gap-3 border-r border-border-primary bg-bg-surface px-3 py-3 text-right select-none',
        className
      )}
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

export interface CodeEditorHighlightProps {
  code: string;
  language?: SupportedLanguage;
}

export async function CodeEditorHighlight({
  code,
  language = 'javascript',
}: CodeEditorHighlightProps) {
  const html = await codeToHtml(code || ' ', {
    lang: language === 'plaintext' ? 'text' : language,
    theme: 'vesper',
  });

  return (
    <div
      className="absolute inset-0 overflow-hidden p-3 font-mono text-sm leading-5 whitespace-pre-wrap break-words pointer-events-none"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export interface CodeEditorTextareaProps {
  value?: string;
  onChange?: (value: string) => void;
  onPaste?: (e: React.ClipboardEvent) => void;
  className?: string;
}

export const CodeEditorTextarea = forwardRef<
  HTMLTextAreaElement,
  CodeEditorTextareaProps
>(({ className, value, onChange, onPaste, ...props }, ref) => {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={twMerge('flex-1 relative', className)}>
      <textarea
        ref={ref}
        className="absolute inset-0 w-full h-full bg-transparent font-mono text-sm text-text-primary resize-none focus:outline-none leading-5 p-3 caret-accent-green"
        placeholder="// paste your code here..."
        spellCheck={false}
        value={value}
        onChange={handleChange}
        onPaste={onPaste}
        {...props}
      />
    </div>
  );
});

CodeEditorTextarea.displayName = 'CodeEditorTextarea';
