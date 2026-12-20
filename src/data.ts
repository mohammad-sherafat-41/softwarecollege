import type { Course, Mission, Question, Topic } from './types';
export const topics: Topic[] = [
  { id:'react', title:'React', category:'Frontend', description:'Build fast, component-driven interfaces.', icon:'⚛️', color:'#62d9f5', lessons:24, level:'Beginner' },
  { id:'typescript', title:'TypeScript', category:'Languages', description:'Write safer JavaScript with types.', icon:'TS', color:'#5489ee', lessons:18, level:'Beginner' },
  { id:'node', title:'Node.js', category:'Backend', description:'Build scalable server-side applications.', icon:'⬢', color:'#70c978', lessons:22, level:'Intermediate' },
  { id:'dotnet', title:'.NET', category:'Backend', description:'Modern services with C# and .NET.', icon:'.NET', color:'#9a83ed', lessons:20, level:'Intermediate' },
  { id:'python', title:'Python', category:'Languages', description:'A versatile language for software and AI.', icon:'🐍', color:'#f1c75b', lessons:28, level:'Beginner' },
  { id:'docker', title:'Docker', category:'DevOps', description:'Package and run apps consistently.', icon:'🐳', color:'#4da8ed', lessons:14, level:'Intermediate' },
  { id:'postgres', title:'PostgreSQL', category:'Data', description:'Design reliable relational data systems.', icon:'🐘', color:'#76a8dc', lessons:16, level:'Intermediate' },
  { id:'aws', title:'AWS', category:'Cloud', description:'Build and operate cloud-native systems.', icon:'☁️', color:'#f5a94e', lessons:26, level:'Advanced' },
  { id:'kubernetes', title:'Kubernetes', category:'DevOps', description:'Orchestrate containers at scale.', icon:'☸', color:'#688be8', lessons:19, level:'Advanced' },
  { id:'ai-agents', title:'Agentic AI', category:'AI & Data', description:'Design agents that plan, use tools, and evaluate.', icon:'✳', color:'#bd8bff', lessons:15, level:'Advanced' },
  { id:'redis', title:'Redis', category:'Data', description:'Fast data structures and caching patterns.', icon:'◈', color:'#ee7777', lessons:11, level:'Intermediate' },
  { id:'git', title:'Git & GitHub', category:'Engineering', description:'Collaborate with modern version control.', icon:'⑂', color:'#ef956b', lessons:12, level:'Beginner' }
];
const lesson = (id:string,title:string,duration:string,type:'video'|'article'|'lab',summary:string) => ({id,title,duration,type,summary});
export const courses: Course[] = [
 { id:'fullstack-ts', title:'Full-stack TypeScript Developer', subtitle:'From first component to production API', description:'Build a complete web product with React, TypeScript, Node.js, and PostgreSQL. Learn clean boundaries, testing, and deployment.', category:'Full Stack', level:'Beginner', duration:'12h 40m', accent:'#65d9ee', tags:['React','TypeScript','Node.js','PostgreSQL'], lessons:[
 lesson('ts-1','The modern web engineering map','08:20','video','Understand the browser, server, APIs, and data layer.'),
 lesson('ts-2','TypeScript foundations','18 min','article','Model data and functions with useful types.'),
 lesson('ts-3','Build your first React interface','22 min','lab','Compose a responsive UI from reusable components.'),
 lesson('ts-4','Design a REST API with Node.js','26 min','video','Create routes, validation, and error handling.'),
 lesson('ts-5','Persist data with PostgreSQL','30 min','lab','Model relational data and query it safely.'),
 lesson('ts-6','Testing and production readiness','24 min','article','Add tests, observability, and deployment checks.')
 ]},
 { id:'backend-architecture', title:'Backend Engineering & Architecture', subtitle:'Design systems that are easy to evolve', description:'Explore API design, domain boundaries, SOLID, persistence, asynchronous messaging, reliability, and testing.', category:'Backend', level:'Intermediate', duration:'9h 20m', accent:'#a78bfa', tags:['Node.js','.NET','SOLID','DDD'], lessons:[
 lesson('be-1','What makes a good backend?','12 min','video','Explore responsibilities and system boundaries.'),
 lesson('be-2','SOLID in practical services','20 min','article','Apply the principles without overengineering.'),
 lesson('be-3','Domain-driven design essentials','28 min','video','Discover entities, value objects, and aggregates.'),
 lesson('be-4','API contracts and validation','24 min','lab','Design predictable APIs with explicit contracts.')
 ]},
 { id:'agentic-dev', title:'Agentic Software Development', subtitle:'Build, test, and ship with AI coding agents', description:'Design agent workflows for issue planning, repository context, implementation, automated testing, review, and safe delivery.', category:'AI Engineering', level:'Advanced', duration:'7h 10m', accent:'#f6a66f', tags:['AI Agents','GitHub','Evaluation','DevOps'], lessons:[
 lesson('ag-1','Agentic development fundamentals','14 min','video','Understand agent loops, tools, context, and guardrails.'),
 lesson('ag-2','Issue-driven implementation workflows','18 min','article','Turn scoped issues into reviewable changes.'),
 lesson('ag-3','Testing and evaluating agent output','25 min','lab','Create repeatable quality gates and evaluations.'),
 lesson('ag-4','Multi-agent orchestration patterns','30 min','video','Coordinate specialist agents with clear contracts.')
 ]},
 { id:'python-data', title:'Python for Data & Automation', subtitle:'Practical scripts, APIs, and data workflows', description:'Learn Python fundamentals and build automation that connects APIs, files, and data pipelines.', category:'Data Engineering', level:'Beginner', duration:'8h 30m', accent:'#f3ca69', tags:['Python','APIs','Automation'], lessons:[
 lesson('py-1','Python essentials','20 min','video','Variables, collections, functions, and modules.'),
 lesson('py-2','Work with files and APIs','24 min','lab','Build useful integrations with external services.'),
 lesson('py-3','Structure maintainable Python projects','18 min','article','Separate concerns and test your code.')
 ]},
 { id:'devops-cloud', title:'Cloud & DevOps Foundations', subtitle:'From containers to reliable delivery', description:'Understand Docker, CI/CD, cloud infrastructure, observability, and deployment practices.', category:'DevOps', level:'Intermediate', duration:'10h 15m', accent:'#70c6a5', tags:['Docker','Kubernetes','CI/CD','Cloud'], lessons:[
 lesson('do-1','DevOps principles','12 min','video','Shorten feedback loops and improve delivery.'),
 lesson('do-2','Containerize an application','22 min','lab','Build images and configure runtime settings.'),
 lesson('do-3','CI/CD pipeline design','20 min','article','Automate repeatable quality and delivery steps.')
 ]}
];
export const principles: Topic[] = [
 {id:'solid',title:'SOLID',category:'Design Principles',description:'Five principles for maintainable object-oriented design.',icon:'◇',color:'#9c8cf5',lessons:8,level:'Intermediate'},
 {id:'dry',title:'DRY',category:'Design Principles',description:'Reduce harmful duplication without hiding intent.',icon:'↗',color:'#5bd6c2',lessons:3,level:'Beginner'},
 {id:'kiss',title:'KISS',category:'Design Principles',description:'Prefer the simplest design that solves the real problem.',icon:'✦',color:'#f5b96b',lessons:3,level:'Beginner'},
 {id:'yagni',title:'YAGNI',category:'Design Principles',description:'Avoid speculative features until evidence calls for them.',icon:'◎',color:'#ed8d9d',lessons:2,level:'Beginner'},
 {id:'ddd',title:'Domain-Driven Design',category:'Architecture',description:'Shape software around the domain and its language.',icon:'⌘',color:'#79a8ed',lessons:12,level:'Advanced'},
 {id:'clean-architecture',title:'Clean Architecture',category:'Architecture',description:'Keep policy independent from infrastructure details.',icon:'◉',color:'#ae8af1',lessons:10,level:'Advanced'},
 {id:'testing',title:'Test Pyramid',category:'Quality',description:'Balance fast feedback with confidence in behavior.',icon:'△',color:'#67cba0',lessons:6,level:'Intermediate'},
 {id:'security',title:'Secure by Design',category:'Quality',description:'Make security a property of the system from day one.',icon:'⬡',color:'#ed9a76',lessons:7,level:'Intermediate'}
];
export const questions: Question[] = [
 {id:'q1',prompt:'Which TypeScript feature helps narrow a union type safely?',options:['Type guard','Decorator','Namespace','Enum only'],answer:0,explanation:'Type guards refine the type of a value inside a conditional branch.'},
 {id:'q2',prompt:'What is the primary purpose of a database index?',options:['Encrypt every row','Speed up selected lookups','Replace backups','Guarantee no duplicates'],answer:1,explanation:'Indexes improve lookup performance, with storage and write costs.'},
 {id:'q3',prompt:'Which principle advises against speculative features?',options:['DRY','SOLID','YAGNI','CQRS'],answer:2,explanation:'YAGNI means You Aren’t Gonna Need It: build for demonstrated needs.'},
 {id:'q4',prompt:'What should execute untrusted learner code?',options:['The browser main thread','A sandboxed isolated runner','The admin dashboard','A localStorage callback'],answer:1,explanation:'Arbitrary code needs an isolated, resource-limited execution environment.'}
];
export const missions: Mission[] = [
 {id:'mission-first',title:'First steps',description:'Complete your first learning lesson.',xp:100,progress:0,total:1},
 {id:'mission-quiz',title:'Knowledge check',description:'Answer 4 questions in the quiz arena.',xp:150,progress:0,total:4},
 {id:'mission-explore',title:'Curious engineer',description:'Explore 3 technology topics.',xp:80,progress:0,total:3},
 {id:'mission-course',title:'Course starter',description:'Complete 3 lessons in any course.',xp:200,progress:0,total:3}
];
