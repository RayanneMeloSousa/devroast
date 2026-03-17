import { db } from '../index';
import { submissions, analyses, issues, type NewSubmission, type NewAnalysis, type NewIssue } from '../schema';
import { eq, asc, desc, sql } from 'drizzle-orm';

export async function createSubmission(data: NewSubmission) {
  const [result] = await db.insert(submissions).values(data).returning();
  return result;
}

export async function createAnalysis(data: NewAnalysis) {
  const [result] = await db.insert(analyses).values(data).returning();
  return result;
}

export async function createIssue(data: NewIssue) {
  const [result] = await db.insert(issues).values(data).returning();
  return result;
}

export async function getSubmissionById(id: string) {
  const [result] = await db.select().from(submissions).where(eq(submissions.id, id));
  return result;
}

export async function getAnalysisBySubmissionId(submissionId: string) {
  const [result] = await db
    .select()
    .from(analyses)
    .where(eq(analyses.submissionId, submissionId));
  return result;
}

export async function getIssuesByAnalysisId(analysisId: string) {
  return db.select().from(issues).where(eq(issues.analysisId, analysisId));
}

export interface LeaderboardEntry {
  rank: number;
  submissionId: string;
  code: string;
  language: string;
  score: number;
  summary: string | null;
  createdAt: Date;
}

export async function getLeaderboard(limit = 10): Promise<LeaderboardEntry[]> {
  const rows = await db
    .select({
      submissionId: submissions.id,
      code: submissions.code,
      language: submissions.language,
      score: analyses.score,
      summary: analyses.summary,
      createdAt: submissions.createdAt,
    })
    .from(submissions)
    .innerJoin(analyses, eq(submissions.id, analyses.submissionId))
    .orderBy(asc(analyses.score))
    .limit(limit);

  return rows.map((row, index) => ({
    rank: index + 1,
    ...row,
  }));
}

export async function getSubmissionWithAnalysis(submissionId: string) {
  const submission = await getSubmissionById(submissionId);
  if (!submission) return null;

  const analysis = await getAnalysisBySubmissionId(submissionId);
  if (!analysis) return { submission, analysis: null, issues: [] };

  const issueList = await getIssuesByAnalysisId(analysis.id);

  return {
    submission,
    analysis,
    issues: issueList,
  };
}

export async function getTotalSubmissions() {
  const [result] = await db
    .select({ count: sql<number>`count(*)` })
    .from(submissions);
  return result?.count ?? 0;
}

export async function getAverageScore() {
  const [result] = await db
    .select({ avg: sql<number>`avg(${analyses.score})` })
    .from(analyses);
  return result?.avg ?? 0;
}
