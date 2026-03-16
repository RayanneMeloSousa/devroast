'use client';

import { useState } from 'react';
import {
  Button,
  CodeEditorBody,
  CodeEditorHeader,
  CodeEditorLineNumbers,
  CodeEditorRoot,
  CodeEditorTextarea,
  NavbarLink,
  NavbarLinks,
  NavbarLogo,
  NavbarRoot,
  NavbarSpacer,
  Toggle,
} from '@/components/ui';

export default function Home() {
  const [code, setCode] = useState('');

  const leaderboardData = [
    {
      rank: 1,
      score: '1.2',
      code: [
        'eval(prompt("enter code"))',
        'document.write(response)',
        '// trust the user lol',
      ],
      lang: 'javascript',
    },
    {
      rank: 2,
      score: '1.8',
      code: [
        'if (x == true) { return true; }',
        'else if (x == false) { return false; }',
        'else { return !false; }',
      ],
      lang: 'typescript',
    },
    {
      rank: 3,
      score: '2.1',
      code: ['SELECT * FROM users WHERE 1=1', '-- TODO: add authentication'],
      lang: 'sql',
    },
  ];

  const hasCode = code.trim().length > 0;

  return (
    <div className="flex flex-col items-center px-10 pb-16 pt-10 gap-8">
      <div className="flex flex-col gap-3 max-w-[780px] w-full items-center text-center">
        <h1 className="font-mono text-4xl font-bold text-text-primary flex items-center gap-3">
          <span className="text-accent-green">$</span>
          paste your code. get roasted.
        </h1>
        <p className="font-mono text-sm text-text-secondary">
          // drop your code below and we&apos;ll rate it — brutally honest or
          full roast mode
        </p>
      </div>

      <CodeEditorRoot>
        <CodeEditorHeader />
        <CodeEditorBody>
          <CodeEditorLineNumbers />
          <CodeEditorTextarea value={code} onChange={setCode} />
        </CodeEditorBody>
      </CodeEditorRoot>

      <div className="flex items-center justify-between max-w-[780px] w-full">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <Toggle defaultChecked />
            <span className="font-mono text-sm text-accent-green">
              roast mode
            </span>
          </div>
          <span className="font-mono text-xs text-text-tertiary">
            // maximum sarcasm enabled
          </span>
        </div>
        <Button variant="primary" disabled={!hasCode}>
          $ roast_my_code
        </Button>
      </div>

      <div className="flex items-center gap-6 font-mono text-xs text-text-tertiary">
        <span>2,847 codes roasted</span>
        <span>·</span>
        <span>avg score: 4.2/10</span>
      </div>

      <div className="flex flex-col gap-6 max-w-[960px] w-full">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-sm font-bold text-text-primary flex items-center gap-2">
            <span className="text-accent-green">//</span>
            shame_leaderboard
          </h2>
          <Button variant="link">$ view_all &gt;&gt;</Button>
        </div>
        <p className="font-mono text-xs text-text-tertiary">
          // the worst code on the internet, ranked by shame
        </p>

        <div className="border border-border-primary">
          <div className="flex items-center bg-bg-surface border-b border-border-primary px-5 h-10">
            <span className="font-mono text-xs text-text-tertiary w-12">
              rank
            </span>
            <span className="font-mono text-xs text-text-tertiary w-[70px]">
              score
            </span>
            <span className="font-mono text-xs text-text-tertiary flex-1">
              code
            </span>
            <span className="font-mono text-xs text-text-tertiary w-24">
              lang
            </span>
          </div>

          {leaderboardData.map((item) => (
            <div
              key={item.rank}
              className="flex items-center px-5 py-4 border-b border-border-primary last:border-b-0"
            >
              <span className="font-mono text-xs text-text-tertiary w-12">
                {item.rank}
              </span>
              <span className="font-mono text-xs font-bold text-accent-red w-[70px]">
                {item.score}
              </span>
              <div className="flex flex-col gap-0.5 flex-1">
                {item.code.map((line, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-xs text-text-primary truncate"
                  >
                    {line}
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs text-text-tertiary w-24">
                {item.lang}
              </span>
            </div>
          ))}
        </div>

        <p className="font-mono text-xs text-text-tertiary text-center">
          showing top 3 of 2,847 · view full leaderboard &gt;&gt;
        </p>
      </div>
    </div>
  );
}
