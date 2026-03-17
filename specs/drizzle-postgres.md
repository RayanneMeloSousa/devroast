# Especificação - Drizzle ORM + PostgreSQL

## Visão Geral

- **Tipo**: Banco de dados relacional (PostgreSQL)
- **ORM**: Drizzle ORM
- **Container**: Docker Compose
- **Autenticação**: Não há (anônimo)

> **Nota**: O app funciona em modo ephemeral por padrão, mas requer banco de dados para o **Shame Leaderboard** funcionar com dados reais.

---

## Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: devroast-db
    environment:
      POSTGRES_USER: devroast
      POSTGRES_PASSWORD: devroast
      POSTGRES_DB: devroast
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

## Enums

### Severity (Severidade da análise)

```typescript
export const severityEnum = pgEnum('severity', ['critical', 'warning', 'good']);
```

| Valor | Descrição |
|-------|-----------|
| `critical` | Problema crítico de segurança/performance |
| `warning` | Problema moderado ou code smell |
| `good` | Código aceitável |

### RoastMode (Modo de análise)

```typescript
export const roastModeEnum = pgEnum('roast_mode', ['balanced', 'full_roast']);
```

| Valor | Descrição |
|-------|-----------|
| `balanced` | Análise crítica mas construtiva |
| `full_roast` | Modo máximo de sarcasmo |

---

## Tabelas

### submissions

Armazena os códigos submetidos para análise.

```typescript
export const submissions = pgTable('submissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  code: text('code').notNull(),
  language: varchar('language', { length: 50 }).notNull(),
  roastMode: roastModeEnum('roast_mode').notNull().default('balanced'),
  ipHash: varchar('ip_hash', { length: 64 }), // hash SHA256 do IP (anonimizado)
  createdAt: timestamp('created_at').notNull().defaultNow(),
});
```

### analyses

Armazena as análises geradas para cada submissão.

```typescript
export const analyses = pgTable('analyses', {
  id: uuid('id').primaryKey().defaultRandom(),
  submissionId: uuid('submission_id')
    .notNull()
    .references(() => submissions.id, { onDelete: 'cascade' }),
  score: real('score').notNull(), // 0-10 (menor = pior)
  summary: text('summary'), // resumo do roast
  createdAt: timestamp('created_at').notNull().defaultNow(),
});
```

### issues

Armazena os problemas individualizados encontrados no código.

```typescript
export const issues = pgTable('issues', {
  id: uuid('id').primaryKey().defaultRandom(),
  analysisId: uuid('analysis_id')
    .notNull()
    .references(() => analyses.id, { onDelete: 'cascade' }),
  severity: severityEnum('severity').notNull(),
  line: integer('line'), // linha do código (opcional)
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  suggestion: text('suggestion'), // sugestão de melhoria
  createdAt: timestamp('created_at').notNull().defaultNow(),
});
```

---

## Relations

```
submissions (1) ──< analyses (1) ──< issues (N)
```

- `submissions` → `analyses`: One-to-One
- `analyses` → `issues`: One-to-Many

---

## Tipos TypeScript

```typescript
export type Submission = typeof submissions.$inferSelect;
export type NewSubmission = typeof submissions.$inferInsert;

export type Analysis = typeof analyses.$inferSelect;
export type NewAnalysis = typeof analyses.$inferInsert;

export type Issue = typeof issues.$inferSelect;
export type NewIssue = typeof issues.$inferInsert;
```

---

## To-Dos de Implementação

### Fase 1: Setup

- [ ] Adicionar dependências: `drizzle-orm`, `drizzle-kit`, `pg`
- [ ] Criar arquivo `docker-compose.yml` com PostgreSQL
- [ ] Criar arquivo `.env` com `DATABASE_URL`
- [ ] Criar arquivo `drizzle.config.ts`
- [ ] Criar arquivo `src/db/index.ts` com conexão

### Fase 2: Schema

- [ ] Criar `src/db/schema/index.ts` com enums e tabelas
- [ ] Criar `src/db/schema/*.ts` separados por entidade
- [ ] Executar `drizzle-kit push` para criar tabelas

### Fase 3: Queries

- [ ] Criar `src/db/queries/submissions.ts`
- [ ] Criar `src/db/queries/analyses.ts`
- [ ] Criar `src/db/queries/issues.ts`
- [ ] Criar `src/db/queries/leaderboard.ts`

### Fase 4: Integração

- [ ] Atualizar `src/app/page.tsx` para buscar dados do banco
- [ ] Criar API route para submissão: `POST /api/roast`
- [ ] Criar API route para leaderboard: `GET /api/leaderboard`

### Fase 5: Utils

- [ ] Criar helper para hash de IP
- [ ] Configurar pool de conexões
- [ ] Adicionar migrations (opcional para desenvolvimento)

---

## Variáveis de Ambiente

```env
# .env
DATABASE_URL=postgresql://devroast:devroast@localhost:5432/devroast
```

---

## Comandos Úteis

```bash
# Iniciar PostgreSQL
docker compose up -d

# Gerar migrations
drizzle-kit generate

# Push schema para banco
drizzle-kit push

# Studio (UI do Drizzle)
drizzle-kit studio
```
