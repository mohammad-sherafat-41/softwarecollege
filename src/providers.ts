import type { Course, LearnerState, Topic } from './types';
import { courses, principles, topics } from './data';
import { loadLearner, saveLearner } from './storage';

/** Provider contracts keep UI/domain logic independent from the hosting backend. */
export interface ContentProvider {
  getCourses(): Promise<Course[]>;
  getTechnologies(): Promise<Topic[]>;
  getPrinciples(): Promise<Topic[]>;
}
export interface ProgressProvider {
  load(): LearnerState;
  save(state: LearnerState): void;
}
export interface CodeExecutionProvider {
  readonly mode: 'demo' | 'remote-sandbox';
  run(source: string, language: string, challengeId: string): Promise<{ status: 'passed' | 'failed' | 'unavailable'; output: string }>;
}
export class LocalJsonProvider implements ContentProvider {
  async getCourses() { return courses; }
  async getTechnologies() { return topics; }
  async getPrinciples() { return principles; }
}
export class BrowserProgressProvider implements ProgressProvider {
  load() { return loadLearner(); }
  save(state: LearnerState) { saveLearner(state); }
}
/** Deliberately non-executing adapter. Replace only with an isolated remote runner. */
export class DemoCodeExecutionProvider implements CodeExecutionProvider {
  readonly mode = 'demo' as const;
  async run() { return { status: 'unavailable' as const, output: 'Execution is not connected. Your code has not been run.' }; }
}
/** Future adapter contract; requires an authenticated, configured API endpoint. */
export class HttpContentProvider implements ContentProvider {
  constructor(private readonly baseUrl: string, private readonly fetcher: typeof fetch = fetch) {}
  private async get<T>(path: string): Promise<T> {
    const response = await this.fetcher(new URL(path, this.baseUrl));
    if (!response.ok) throw new Error(`Content API failed: ${response.status}`);
    return response.json() as Promise<T>;
  }
  getCourses() { return this.get<Course[]>('/courses'); }
  getTechnologies() { return this.get<Topic[]>('/technologies'); }
  getPrinciples() { return this.get<Topic[]>('/principles'); }
}
export const contentProvider: ContentProvider = new LocalJsonProvider();
export const progressProvider: ProgressProvider = new BrowserProgressProvider();
export const codeExecutionProvider: CodeExecutionProvider = new DemoCodeExecutionProvider();
