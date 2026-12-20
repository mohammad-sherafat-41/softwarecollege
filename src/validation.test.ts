import { describe, expect, it } from 'vitest';
import { courses, questions, topics } from './data';
import { validateContent } from './validation';
describe('content validation', () => {
  it('accepts the bundled starter library', () => {
    expect(validateContent({ courses, topics, questions })).toEqual([]);
  });
  it('reports an invalid quiz answer index', () => {
    const invalid = [{ ...questions[0], answer: 9 }];
    expect(validateContent({ courses, topics, questions: invalid }).some(issue => issue.path.endsWith('.answer'))).toBe(true);
  });
});
