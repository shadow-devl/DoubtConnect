export const SUBJECT_CATEGORIES = [
  'All',
  'Data Structures',
  'Algorithms',
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'Mathematics',
  'Web Development',
  'Software Engineering',
] as const;

export const SUBJECT_TOPIC_MAPPING: Record<string, string[]> = {
  'Data Structures': [
    'Binary Search Tree',
    'AVL Trees',
    'Graphs & Traversals',
    'Heaps & Priority Queues',
    'Linked Lists',
    'Stacks & Queues',
    'Hash Tables',
  ],
  'Algorithms': [
    'Dynamic Programming',
    'Greedy Algorithms',
    'Divide and Conquer',
    'Backtracking',
    'Graph Shortest Path',
    'Sorting & Searching',
  ],
  'DBMS': [
    'Normalization',
    'SQL Queries & Joins',
    'Indexing & B-Trees',
    'Transactions & ACID',
    'Concurrency Control',
    'ER Modeling',
  ],
  'Operating Systems': [
    'Process Scheduling (SJF, RR)',
    'Deadlocks & Banker Algorithm',
    'Page Replacement in OS',
    'Virtual Memory & Paging',
    'Semaphores & Mutex',
  ],
  'Computer Networks': [
    'Difference between TCP and UDP',
    'OSI vs TCP/IP Model',
    'Subnetting & IP Addressing',
    'Routing Protocols (OSPF, BGP)',
    'DNS & HTTP Protocols',
  ],
  'Mathematics': [
    'Discrete Mathematics',
    'Linear Algebra',
    'Probability & Statistics',
    'Graph Theory',
    'Calculus',
  ],
  'Web Development': [
    'JavaScript & TypeScript',
    'React & State Management',
    'Node.js & Express',
    'REST APIs',
    'CSS & Responsive Design',
  ],
  'Software Engineering': [
    'Design Patterns',
    'Agile & Scrum',
    'Testing (Unit/Integration)',
    'Git & Version Control',
  ],
};

export const INITIAL_STUDENT_USER = {
  id: 'usr_student_aarav',
  name: 'Aarav Patel',
  email: 'aarav.p@university.edu',
  avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
  role: 'student' as const,
  department: 'Computer Science & Engineering',
  year: '2nd Year B.Tech',
  subjectsOfInterest: ['Data Structures', 'DBMS', 'Operating Systems'],
};

export const INITIAL_HELPER_USER = {
  id: 'helper_rohan_mehta',
  name: 'Rohan Mehta',
  email: 'rohan.m@university.edu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'helper' as const,
  department: 'Computer Science & Engineering',
  year: '3rd Year B.Tech',
  subjectsOfInterest: ['Data Structures', 'Algorithms'],
};
