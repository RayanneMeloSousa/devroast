import {
  AnalysisCardDescription,
  AnalysisCardHeader,
  AnalysisCardRoot,
  AnalysisCardTitle,
  Badge,
  Button,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockRoot,
  DiffLine,
  NavbarLink,
  NavbarLinks,
  NavbarLogo,
  NavbarRoot,
  NavbarSpacer,
  ScoreRing,
  TableRowCell,
  TableRowRoot,
  Toggle,
} from '@/components/ui';

export default function ComponentsPage() {
  return (
    <div className="min-h-screen bg-bg-page">
      <NavbarRoot>
        <NavbarLogo />
        <NavbarSpacer />
        <NavbarLinks>
          <NavbarLink href="/leaderboard">leaderboard</NavbarLink>
        </NavbarLinks>
      </NavbarRoot>

      <div className="mx-auto max-w-4xl space-y-12 p-10">
        <h1 className="font-mono text-3xl font-bold text-text-primary">
          {'//'} component_library
        </h1>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-lg font-bold text-text-primary">
            <span className="text-accent-green">{'//'}</span>
            typography_samples
          </h2>

          <div className="flex flex-col gap-5">
            <span className="font-mono text-4xl font-bold text-text-primary">
              paste your code. get roasted.
            </span>
            <span className="font-mono text-sm font-bold text-text-primary">
              {'//'} detailed_analysis
            </span>
            <span className="font-mono text-sm text-text-secondary">
              description text sample
            </span>
            <span className="font-mono text-xs text-text-tertiary">
              lang: javascript · 7 lines
            </span>
            <span className="font-mono text-sm" style={{ color: '#FFC799' }}>
              function calculateTotal()
            </span>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-lg font-bold text-text-primary">
            <span className="text-accent-green">{'//'}</span>
            buttons
          </h2>

          <div className="flex flex-wrap gap-4 rounded-lg border border-border-primary bg-bg-surface p-6">
            <Button variant="primary">$ roast_my_code</Button>
            <Button variant="secondary">$ share_roast</Button>
            <Button variant="link">$ view_all &gt;&gt;</Button>
            <Button variant="destructive">$ delete</Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-lg font-bold text-text-primary">
            <span className="text-accent-green">{'//'}</span>
            toggle
          </h2>

          <div className="flex flex-wrap items-center gap-8 rounded-lg border border-border-primary bg-bg-surface p-6">
            <div className="flex items-center gap-3">
              <Toggle defaultChecked />
              <span className="font-mono text-sm text-accent-green">
                roast mode
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Toggle defaultChecked={false} />
              <span className="font-mono text-sm text-text-secondary">
                roast mode
              </span>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-lg font-bold text-text-primary">
            <span className="text-accent-green">{'//'}</span>
            badges
          </h2>

          <div className="flex flex-wrap items-center gap-6 rounded-lg border border-border-primary bg-bg-surface p-6">
            <Badge variant="critical" label="critical" />
            <Badge variant="warning" label="warning" />
            <Badge variant="good" label="good" />
            <Badge variant="verdict" label="needs_serious_help" />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-lg font-bold text-text-primary">
            <span className="text-accent-green">{'//'}</span>
            analysis_card
          </h2>

          <div className="flex flex-col gap-3">
            <AnalysisCardRoot>
              <AnalysisCardHeader severity="critical" />
              <AnalysisCardTitle>
                using var instead of const/let
              </AnalysisCardTitle>
              <AnalysisCardDescription>
                the var keyword is function-scoped rather than block-scoped,
                which can lead to unexpected behavior and bugs. modern
                javascript uses const for immutable bindings and let for mutable
                ones.
              </AnalysisCardDescription>
            </AnalysisCardRoot>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-lg font-bold text-text-primary">
            <span className="text-accent-green">{'//'}</span>
            code_block
          </h2>

          <div className="w-[560px] max-w-full">
            <CodeBlockRoot>
              <CodeBlockHeader lang="javascript" />
              <CodeBlockContent
                code={`function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`}
              />
            </CodeBlockRoot>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-lg font-bold text-text-primary">
            <span className="text-accent-green">{'//'}</span>
            diff_lines
          </h2>

          <div className="w-[560px] max-w-full overflow-hidden rounded-none border border-border-primary">
            <DiffLine type="removed" code="var total = 0;" />
            <DiffLine type="added" code="const total = 0;" />
            <DiffLine
              type="context"
              code="for (let i = 0; i < items.length; i++) {"
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-lg font-bold text-text-primary">
            <span className="text-accent-green">{'//'}</span>
            table_rows
          </h2>

          <div className="w-[560px] max-w-full overflow-hidden rounded-none border border-border-primary">
            <TableRowRoot>
              <TableRowCell width="w-10">
                <span className="font-mono text-sm text-text-tertiary">#1</span>
              </TableRowCell>
              <TableRowCell width="w-[60px]">
                <span className="font-mono text-sm font-bold text-accent-red">
                  2.1
                </span>
              </TableRowCell>
              <TableRowCell className="flex-1">
                <span className="font-mono text-xs text-text-secondary truncate block">
                  function calculateTotal(items) {'{'} var total = 0; ...
                </span>
              </TableRowCell>
              <TableRowCell width="w-[100px]">
                <span className="font-mono text-xs text-text-tertiary">
                  javascript
                </span>
              </TableRowCell>
            </TableRowRoot>
            <TableRowRoot>
              <TableRowCell width="w-10">
                <span className="font-mono text-sm text-text-tertiary">#2</span>
              </TableRowCell>
              <TableRowCell width="w-[60px]">
                <span className="font-mono text-sm font-bold text-accent-red">
                  3.5
                </span>
              </TableRowCell>
              <TableRowCell className="flex-1">
                <span className="font-mono text-xs text-text-secondary truncate block">
                  const getData = async () =&gt; {'{'} return await fetch...
                </span>
              </TableRowCell>
              <TableRowCell width="w-[100px]">
                <span className="font-mono text-xs text-text-tertiary">
                  typescript
                </span>
              </TableRowCell>
            </TableRowRoot>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-lg font-bold text-text-primary">
            <span className="text-accent-green">{'//'}</span>
            score_ring
          </h2>

          <div className="flex flex-wrap gap-8 rounded-lg border border-border-primary bg-bg-surface p-6">
            <ScoreRing score={3.5} maxScore={10} />
            <ScoreRing score={8.2} maxScore={10} />
            <ScoreRing score={2.1} maxScore={10} />
          </div>
        </section>
      </div>
    </div>
  );
}
