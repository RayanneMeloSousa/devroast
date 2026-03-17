import { pgTable, text, varchar, uuid, timestamp, real, integer, pgEnum } from 'drizzle-orm/pg-core';

export const severityEnum = pgEnum('severity', ['critical', 'warning', 'good']);

export const roastModeEnum = pgEnum('roast_mode', ['balanced', 'full_roast']);

export const submissions = pgTable('submissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  code: text('code').notNull(),
  language: varchar('language', { length: 50 }).notNull(),
  roastMode: roastModeEnum('roast_mode').notNull().default('balanced'),
  ipHash: varchar('ip_hash', { length: 64 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const analyses = pgTable('analyses', {
  id: uuid('id').primaryKey().defaultRandom(),
  submissionId: uuid('submission_id').notNull(),
  score: real('score').notNull(),
  summary: text('summary'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const issues = pgTable('issues', {
  id: uuid('id').primaryKey().defaultRandom(),
  analysisId: uuid('analysis_id').notNull(),
  severity: severityEnum('severity').notNull(),
  line: integer('line'),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  suggestion: text('suggestion'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export type Submission = typeof submissions.$inferSelect;
export type NewSubmission = typeof submissions.$inferInsert;

export type Analysis = typeof analyses.$inferSelect;
export type NewAnalysis = typeof analyses.$inferInsert;

export type Issue = typeof issues.$inferSelect;
export type NewIssue = typeof issues.$inferInsert;
