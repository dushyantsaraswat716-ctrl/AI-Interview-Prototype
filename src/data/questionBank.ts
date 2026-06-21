export type Role = 'frontend' | 'backend' | 'fullstack' | 'pm' | 'designer' | 'data';
export type Experience = 'entry' | 'junior' | 'mid' | 'senior' | 'lead';
export type InterviewType = 'technical' | 'behavioral' | 'mixed';

export interface Question {
  id: string;
  question: string;
  type: 'technical' | 'behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  keywords: string[];
  idealAnswerPoints: string[];
  followUp?: string;
  roleSpecific?: Role[];
}

export const questionBank: Question[] = [
  // Frontend Questions
  {
    id: 'fe-1',
    question: 'Explain the concept of closures in JavaScript and provide a practical example of when you would use one.',
    type: 'technical',
    difficulty: 'Medium',
    category: 'JavaScript',
    keywords: ['closure', 'scope', 'function', 'private variable', 'encapsulation'],
    idealAnswerPoints: [
      'Definition: function with access to outer scope',
      'Lexical scoping explanation',
      'Practical example (e.g., counter, module pattern)',
      'Memory considerations',
    ],
    roleSpecific: ['frontend', 'fullstack'],
    followUp: 'How can closures lead to memory leaks, and how would you prevent them?',
  },
  {
    id: 'fe-2',
    question: 'What is the Virtual DOM and how does React use it to improve performance?',
    type: 'technical',
    difficulty: 'Medium',
    category: 'React',
    keywords: ['virtual DOM', 'reconciliation', 'diffing', 'performance', 'render'],
    idealAnswerPoints: [
      'Virtual DOM as lightweight copy of real DOM',
      'Reconciliation process explanation',
      'Diffing algorithm basics',
      'Batch updates for performance',
    ],
    roleSpecific: ['frontend', 'fullstack'],
  },
  {
    id: 'fe-3',
    question: 'How would you optimize a React application that is experiencing performance issues?',
    type: 'technical',
    difficulty: 'Hard',
    category: 'React',
    keywords: ['performance', 'optimization', 'memo', 'useMemo', 'useCallback', 'lazy loading'],
    idealAnswerPoints: [
      'React DevTools profiling',
      'React.memo for component memoization',
      'useMemo and useCallback hooks',
      'Code splitting and lazy loading',
      'Virtual lists for large datasets',
      'Avoiding unnecessary re-renders',
    ],
    roleSpecific: ['frontend', 'fullstack'],
  },
  {
    id: 'fe-4',
    question: 'Explain the difference between controlled and uncontrolled components in React.',
    type: 'technical',
    difficulty: 'Easy',
    category: 'React',
    keywords: ['controlled', 'uncontrolled', 'form', 'state', 'ref'],
    idealAnswerPoints: [
      'Controlled: React state drives input value',
      'Uncontrolled: DOM handles its own state',
      'Use cases for each approach',
      'Ref usage in uncontrolled components',
    ],
    roleSpecific: ['frontend', 'fullstack'],
  },
  {
    id: 'fe-5',
    question: 'What are React hooks? Explain useState and useEffect with examples.',
    type: 'technical',
    difficulty: 'Easy',
    category: 'React',
    keywords: ['hooks', 'useState', 'useEffect', 'functional components', 'side effects'],
    idealAnswerPoints: [
      'Hooks allow state in functional components',
      'useState for local state management',
      'useEffect for side effects',
      'Dependency array explanation',
      'Cleanup function usage',
    ],
    roleSpecific: ['frontend', 'fullstack'],
  },
  // Backend Questions
  {
    id: 'be-1',
    question: 'Explain RESTful API design principles and best practices.',
    type: 'technical',
    difficulty: 'Medium',
    category: 'API Design',
    keywords: ['REST', 'API', 'HTTP methods', 'resources', 'status codes'],
    idealAnswerPoints: [
      'Resource-based URLs',
      'Proper HTTP methods (GET, POST, PUT, DELETE)',
      'Status codes usage',
      'Versioning strategies',
      'Pagination and filtering',
    ],
    roleSpecific: ['backend', 'fullstack'],
  },
  {
    id: 'be-2',
    question: 'What is database indexing and how does it improve query performance?',
    type: 'technical',
    difficulty: 'Medium',
    category: 'Database',
    keywords: ['index', 'query', 'performance', 'B-tree', 'optimization'],
    idealAnswerPoints: [
      'Index as data structure for fast lookup',
      'B-tree structure explanation',
      'Trade-offs (read vs write performance)',
      'When to create indexes',
      'Composite indexes',
    ],
    roleSpecific: ['backend', 'fullstack', 'data'],
  },
  {
    id: 'be-3',
    question: 'Explain the difference between SQL and NoSQL databases. When would you use each?',
    type: 'technical',
    difficulty: 'Easy',
    category: 'Database',
    keywords: ['SQL', 'NoSQL', 'relational', 'document', 'scalability'],
    idealAnswerPoints: [
      'SQL: structured, relational, ACID',
      'NoSQL: flexible schema, horizontal scaling',
      'Use cases for each',
      'Examples (PostgreSQL, MongoDB)',
    ],
    roleSpecific: ['backend', 'fullstack', 'data'],
  },
  // Full Stack Questions
  {
    id: 'fs-1',
    question: 'Explain the difference between REST and GraphQL. When would you choose one over the other?',
    type: 'technical',
    difficulty: 'Medium',
    category: 'API Design',
    keywords: ['REST', 'GraphQL', 'API', 'query', 'flexibility'],
    idealAnswerPoints: [
      'REST: multiple endpoints, fixed structure',
      'GraphQL: single endpoint, flexible queries',
      'Over-fetching vs under-fetching',
      'Use cases for each approach',
      'Caching considerations',
    ],
    roleSpecific: ['fullstack', 'frontend', 'backend'],
  },
  {
    id: 'fs-2',
    question: 'How would you design a real-time chat application architecture?',
    type: 'technical',
    difficulty: 'Hard',
    category: 'System Design',
    keywords: ['websockets', 'real-time', 'architecture', 'scaling', 'messaging'],
    idealAnswerPoints: [
      'WebSockets for real-time communication',
      'Message queuing system',
      'Database design for messages',
      'Scaling considerations',
      'Presence tracking',
    ],
    roleSpecific: ['fullstack', 'backend'],
  },
  // Product Manager Questions
  {
    id: 'pm-1',
    question: 'How do you prioritize features in your product roadmap?',
    type: 'behavioral',
    difficulty: 'Medium',
    category: 'Product Strategy',
    keywords: ['prioritization', 'roadmap', 'stakeholders', 'impact', 'effort'],
    idealAnswerPoints: [
      'Framework usage (RICE, MoSCoW)',
      'Stakeholder input consideration',
      'Data-driven decision making',
      'Balancing quick wins vs long-term investments',
      'Customer feedback integration',
    ],
    roleSpecific: ['pm'],
  },
  {
    id: 'pm-2',
    question: 'Tell me about a time you had to make a product decision with incomplete data.',
    type: 'behavioral',
    difficulty: 'Medium',
    category: 'Decision Making',
    keywords: ['data', 'decision', 'incomplete', 'risk', 'analysis'],
    idealAnswerPoints: [
      'STAR method structure',
      'Available data analysis',
      'Risk assessment',
      'Stakeholder communication',
      'Outcome and learnings',
    ],
    roleSpecific: ['pm'],
  },
  {
    id: 'pm-3',
    question: 'How would you measure the success of a new feature launch?',
    type: 'technical',
    difficulty: 'Medium',
    category: 'Metrics',
    keywords: ['metrics', 'KPI', 'success', 'measurement', 'analytics'],
    idealAnswerPoints: [
      'Defining success metrics upfront',
      'Leading vs lagging indicators',
      'A/B testing approach',
      'User engagement metrics',
      'Business impact measurement',
    ],
    roleSpecific: ['pm'],
  },
  // Data Science Questions
  {
    id: 'ds-1',
    question: 'Explain the bias-variance tradeoff in machine learning.',
    type: 'technical',
    difficulty: 'Medium',
    category: 'Machine Learning',
    keywords: ['bias', 'variance', 'tradeoff', 'overfitting', 'underfitting'],
    idealAnswerPoints: [
      'Bias: error from assumptions',
      'Variance: sensitivity to training data',
      'Tradeoff relationship',
      'Overfitting vs underfitting',
      'Model complexity impact',
    ],
    roleSpecific: ['data'],
  },
  {
    id: 'ds-2',
    question: 'How would you handle missing data in a dataset?',
    type: 'technical',
    difficulty: 'Easy',
    category: 'Data Processing',
    keywords: ['missing data', 'imputation', 'preprocessing', 'cleaning'],
    idealAnswerPoints: [
      'Identify missing patterns',
      'Deletion strategies (listwise, pairwise)',
      'Imputation methods (mean, median, mode)',
      'Advanced imputation (KNN, regression)',
      'Domain-specific considerations',
    ],
    roleSpecific: ['data'],
  },
  // Behavioral Questions (All roles)
  {
    id: 'beh-1',
    question: 'Tell me about a challenging project you worked on. What was your role and how did you overcome obstacles?',
    type: 'behavioral',
    difficulty: 'Easy',
    category: 'Experience',
    keywords: ['challenge', 'project', 'problem solving', 'teamwork'],
    idealAnswerPoints: [
      'Clear project context',
      'Specific role defined',
      'Concrete challenges identified',
      'Problem-solving approach',
      'Measurable outcomes',
    ],
  },
  {
    id: 'beh-2',
    question: 'Tell me about a time when you had to work with a difficult team member.',
    type: 'behavioral',
    difficulty: 'Medium',
    category: 'Teamwork',
    keywords: ['conflict', 'teamwork', 'communication', 'resolution'],
    idealAnswerPoints: [
      'Specific situation described',
      'Professional approach taken',
      'Active listening demonstrated',
      'Resolution achieved',
      'Relationship maintained',
    ],
  },
  {
    id: 'beh-3',
    question: 'Describe a time when you had to learn a new technology quickly for a project.',
    type: 'behavioral',
    difficulty: 'Easy',
    category: 'Learning',
    keywords: ['learning', 'adaptation', 'technology', 'growth'],
    idealAnswerPoints: [
      'Technology and context',
      'Learning approach',
      'Resources utilized',
      'Application in project',
      'Outcome and impact',
    ],
  },
  {
    id: 'beh-4',
    question: 'Tell me about a time you failed. What did you learn from it?',
    type: 'behavioral',
    difficulty: 'Medium',
    category: 'Growth',
    keywords: ['failure', 'learning', 'growth', 'reflection'],
    idealAnswerPoints: [
      'Honest failure description',
      'Personal accountability',
      'Root cause analysis',
      'Specific learnings',
      'Applied improvements',
    ],
  },
  {
    id: 'beh-5',
    question: 'How do you handle tight deadlines and pressure?',
    type: 'behavioral',
    difficulty: 'Easy',
    category: 'Work Style',
    keywords: ['deadline', 'pressure', 'time management', 'stress'],
    idealAnswerPoints: [
      'Prioritization approach',
      'Communication with stakeholders',
      'Time management techniques',
      'Quality maintenance',
      'Specific example',
    ],
  },
  // Technical General Questions
  {
    id: 'tech-1',
    question: 'Explain the difference between authentication and authorization.',
    type: 'technical',
    difficulty: 'Easy',
    category: 'Security',
    keywords: ['authentication', 'authorization', 'security', 'access control'],
    idealAnswerPoints: [
      'Authentication: verifying identity',
      'Authorization: verifying permissions',
      'Examples of each',
      'Common implementations',
    ],
  },
  {
    id: 'tech-2',
    question: 'What is the difference between unit testing and integration testing?',
    type: 'technical',
    difficulty: 'Easy',
    category: 'Testing',
    keywords: ['testing', 'unit test', 'integration test', 'quality'],
    idealAnswerPoints: [
      'Unit: isolated component testing',
      'Integration: component interaction testing',
      'When to use each',
      'Mocking and stubbing',
    ],
  },
  {
    id: 'tech-3',
    question: 'Explain Big O notation and why it matters.',
    type: 'technical',
    difficulty: 'Medium',
    category: 'Algorithms',
    keywords: ['Big O', 'complexity', 'performance', 'algorithm'],
    idealAnswerPoints: [
      'Definition: upper bound of complexity',
      'Common complexities (O(1), O(n), O(log n))',
      'Space vs time complexity',
      'Practical importance',
    ],
  },
  {
    id: 'tech-4',
    question: 'What is Git branching strategy and how do you manage it in a team?',
    type: 'technical',
    difficulty: 'Medium',
    category: 'Version Control',
    keywords: ['git', 'branching', 'workflow', 'team collaboration'],
    idealAnswerPoints: [
      'Branch types (main, develop, feature)',
      'Git flow explanation',
      'Pull request process',
      'Conflict resolution',
      'Industry best practices',
    ],
  },
];

export function getQuestionsForInterview(
  role: Role,
  experience: Experience,
  type: InterviewType,
  count: number = 5
): Question[] {
  let filtered = questionBank.filter((q) => {
    // Filter by interview type
    if (type === 'technical' && q.type !== 'technical') return false;
    if (type === 'behavioral' && q.type !== 'behavioral') return false;

    // Filter by role specificity if defined
    if (q.roleSpecific && !q.roleSpecific.includes(role)) return false;

    // Difficulty based on experience
    if (experience === 'entry' && q.difficulty === 'Hard') return false;
    if (experience === 'senior' || experience === 'lead') {
      // Senior roles get more challenging questions
      return true;
    }

    return true;
  });

  // Shuffle and select
  const shuffled = filtered.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getQuestionById(id: string): Question | undefined {
  return questionBank.find((q) => q.id === id);
}
