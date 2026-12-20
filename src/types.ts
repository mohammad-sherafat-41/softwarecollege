export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export interface Topic { id: string; title: string; category: string; description: string; icon: string; color: string; lessons: number; level: Difficulty; }
export interface Lesson { id: string; title: string; duration: string; type: 'video' | 'article' | 'lab'; summary: string; }
export interface Course { id: string; title: string; subtitle: string; description: string; category: string; level: Difficulty; duration: string; lessons: Lesson[]; tags: string[]; accent: string; }
export interface Question { id: string; prompt: string; options: string[]; answer: number; explanation: string; }
export interface Mission { id: string; title: string; description: string; xp: number; progress: number; total: number; }
export interface LearnerState { completedLessons: string[]; savedCourses: string[]; xp: number; streak: number; completedMissions: string[]; quizBest: Record<string, number>; }
