import type { Course, Question, Topic } from './types';
export interface ValidationIssue { path: string; message: string; }
const unique = (values: string[]) => new Set(values).size === values.length;
export function validateContent(input: { courses: Course[]; topics: Topic[]; questions: Question[] }): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!unique(input.courses.map(x => x.id))) issues.push({ path: 'courses', message: 'Course IDs must be unique.' });
  if (!unique(input.topics.map(x => x.id))) issues.push({ path: 'topics', message: 'Topic IDs must be unique.' });
  if (!unique(input.questions.map(x => x.id))) issues.push({ path: 'questions', message: 'Question IDs must be unique.' });
  input.courses.forEach((course, index) => {
    if (!course.title.trim()) issues.push({ path: `courses[${index}].title`, message: 'Course title is required.' });
    if (!course.lessons.length) issues.push({ path: `courses[${index}].lessons`, message: 'A course needs at least one lesson.' });
    if (!unique(course.lessons.map(x => x.id))) issues.push({ path: `courses[${index}].lessons`, message: 'Lesson IDs must be unique within a course.' });
  });
  input.questions.forEach((question, index) => {
    if (question.options.length < 2) issues.push({ path: `questions[${index}].options`, message: 'At least two options are required.' });
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) issues.push({ path: `questions[${index}].answer`, message: 'Answer index must reference an available option.' });
  });
  return issues;
}
