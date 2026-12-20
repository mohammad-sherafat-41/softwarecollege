import type { LearnerState } from './types';
const KEY = 'software-college:learner:v1';
export const initialLearner: LearnerState = { completedLessons: [], savedCourses: [], xp: 240, streak: 3, completedMissions: [], quizBest: {} };
export function loadLearner(): LearnerState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initialLearner;
    const value = JSON.parse(raw) as Partial<LearnerState>;
    return { ...initialLearner, ...value, completedLessons: Array.isArray(value.completedLessons) ? value.completedLessons : [], savedCourses: Array.isArray(value.savedCourses) ? value.savedCourses : [], completedMissions: Array.isArray(value.completedMissions) ? value.completedMissions : [], quizBest: value.quizBest ?? {} };
  } catch { return initialLearner; }
}
export function saveLearner(state: LearnerState) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* Storage may be unavailable or full. */ } }
export function exportLearner(state: LearnerState) {
  const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), learner: state }, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'software-college-progress.json'; a.click(); URL.revokeObjectURL(url);
}
export async function importLearner(file: File): Promise<LearnerState> {
  const parsed = JSON.parse(await file.text()) as {version?:number; learner?:LearnerState};
  if (parsed.version !== 1 || !parsed.learner || !Array.isArray(parsed.learner.completedLessons)) throw new Error('Unsupported or invalid progress file.');
  return { ...initialLearner, ...parsed.learner };
}
