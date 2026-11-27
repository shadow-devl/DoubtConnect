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

import { UserProfile } from '../types';

export const INITIAL_USER_PROFILE: UserProfile = {
  id: 'usr_active_peer',
  name: 'Riya Deshmukh',
  email: 'riya.deshmukh@university.edu',
  avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
  role: 'student',
  department: 'Computer Science & Engineering',
  year: '3rd Year B.Tech',
  bio: 'Undergraduate CS student interested in algorithms, operating systems, and collaborative peer learning.',
  subjectsOfInterest: ['Data Structures', 'DBMS', 'Operating Systems'],
  expertise: ['Binary Search Tree', 'AVL Trees', 'C++', 'SQL Queries & Joins'],
  preferredFormat: 'online',
  availabilityStatus: 'available',
  availableSlots: ['4:00 PM', '6:00 PM', '8:00 PM'],
  weeklySchedule: [
    { id: 'ts_mon', day: 'Mon', enabled: true, timeRange: '4:00 PM – 8:00 PM' },
    { id: 'ts_tue', day: 'Tue', enabled: true, timeRange: '4:00 PM – 8:00 PM' },
    { id: 'ts_wed', day: 'Wed', enabled: true, timeRange: '2:00 PM – 6:00 PM' },
    { id: 'ts_thu', day: 'Thu', enabled: false, timeRange: '—' },
    { id: 'ts_fri', day: 'Fri', enabled: true, timeRange: '4:00 PM – 7:00 PM' },
    { id: 'ts_sat', day: 'Sat', enabled: true, timeRange: '10:00 AM – 2:00 PM' },
    { id: 'ts_sun', day: 'Sun', enabled: false, timeRange: '—' },
  ],
};

// Kept only for backward compatibility with any script importing them
export const INITIAL_STUDENT_USER = INITIAL_USER_PROFILE;
export const INITIAL_HELPER_USER = INITIAL_USER_PROFILE;
