import { describe, expect, it } from 'vitest';
import { courses, missions, questions, topics } from './data';
describe('learning content', () => {
  it('uses unique course and lesson identifiers', () => {
    const ids = courses.map(c => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    const lessonIds = courses.flatMap(c => c.lessons.map(l => l.id));
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
  });
  it('has valid quiz answer indexes', () => {
    for (const q of questions) {\n    expect(q.answer).toBeGreaterThanOrEqual(0);\n    expect(q.answer).toBeLessThan(q.options.length);\n  }
  });
  it('has unique topic and mission identifiers', () => {
    expect(new Set(topics.map(t => t.id)).size).toBe(topics.length);
    expect(new Set(missions.map(m => m.id)).size).toBe(missions.length);
  });
});
