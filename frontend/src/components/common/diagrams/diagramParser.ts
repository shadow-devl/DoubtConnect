// Universal Diagram Data Types and Intelligent Parser for Academic Doubts

export type DiagramType =
  | 'tree'
  | 'flowchart'
  | 'array'
  | 'linkedlist'
  | 'stack_queue'
  | 'network'
  | 'database'
  | 'os_frames'
  | 'custom';

// Tree node definition
export interface TreeNode {
  id: string;
  value: string | number;
  label?: string;
  status?: 'normal' | 'root' | 'target' | 'successor' | 'highlight' | 'deleted';
  left?: TreeNode;
  right?: TreeNode;
}

// Flowchart step definition
export interface FlowStep {
  id: string;
  title: string;
  description?: string;
  type?: 'start' | 'process' | 'decision' | 'end';
  status?: 'completed' | 'active' | 'pending';
  branchLabel?: string;
}

// Array visualization definition
export interface ArrayCell {
  index: number;
  value: string | number;
  label?: string;
  status?: 'normal' | 'active' | 'sorted' | 'pivot' | 'target';
  pointers?: string[]; // e.g. ['low', 'i']
}

// Linked list node definition
export interface LinkedListNode {
  id: string;
  value: string | number;
  next?: string;
  prev?: string;
  isHead?: boolean;
  isTail?: boolean;
  status?: 'normal' | 'active' | 'inserted' | 'deleted';
}

// Stack & Queue definition
export interface StackQueueItem {
  id: string;
  value: string | number;
  label?: string;
  isTop?: boolean;
  isFront?: boolean;
  isRear?: boolean;
  status?: 'normal' | 'push' | 'pop' | 'highlight';
}

// Network packet/step definition
export interface NetworkStep {
  from: 'client' | 'server';
  to: 'client' | 'server';
  packet: string;
  flags: string;
  seqAck: string;
  description: string;
  color: 'cyan' | 'emerald' | 'amber' | 'purple';
}

// Master Diagram Data Model
export interface UniversalDiagramData {
  type: DiagramType;
  title: string;
  subtitle?: string;
  category: string;
  notes?: string[];
  steps?: { stepNumber: number; title: string; explanation: string; activeNodeId?: string }[];
  currentStepIndex?: number;
  
  // Specific data payloads
  treeData?: {
    root: TreeNode;
    legend?: { color: string; label: string }[];
  };
  flowData?: {
    steps: FlowStep[];
  };
  arrayData?: {
    elements: ArrayCell[];
    title?: string;
  };
  linkedListData?: {
    nodes: LinkedListNode[];
  };
  stackQueueData?: {
    mode: 'stack' | 'queue';
    items: StackQueueItem[];
  };
  networkData?: {
    clientName: string;
    serverName: string;
    protocol: string;
    steps: NetworkStep[];
  };
  databaseData?: {
    joinType: 'inner' | 'left' | 'right' | 'full';
    tableA: { name: string; keys: string[] };
    tableB: { name: string; keys: string[] };
    matchingKeys: string[];
    explanation: string;
  };
  osFramesData?: {
    framesCount: number;
    referenceString: number[];
    steps: { page: number; frames: (number | null)[]; hit: boolean }[];
  };
  rawAscii?: string;
}

// ============================================================================
// PRESET ACADEMIC DIAGRAMS (Matched to university coursework doubts)
// ============================================================================

export const PRESET_DIAGRAMS: Record<string, UniversalDiagramData> = {
  // 1. Binary Search Tree Deletion (P23 Reference Example)
  'bst_deletion': {
    type: 'tree',
    title: 'BST Deletion: Node with Two Children',
    subtitle: 'Replacing node 50 with its Inorder Successor (60) from right subtree',
    category: 'Data Structures & Algorithms',
    notes: [
      'Inorder successor is the smallest node in the right subtree (leftmost node).',
      'It has at most ONE child (a right child), making its deletion straightforward.',
      'Copy successor value into node 50, then recursively delete the successor.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Locate Target Node',
        explanation: 'Identify node [50] which has two children: left child [30] and right child [70].',
        activeNodeId: 'node_50'
      },
      {
        stepNumber: 2,
        title: 'Find Inorder Successor',
        explanation: 'Go to right child [70], then traverse leftmost nodes to find minimum value: [60].',
        activeNodeId: 'node_60'
      },
      {
        stepNumber: 3,
        title: 'Value Replacement',
        explanation: 'Copy value 60 into node 50. The BST property is preserved across all subtrees.',
        activeNodeId: 'node_50_replaced'
      },
      {
        stepNumber: 4,
        title: 'Delete Duplicate Successor',
        explanation: 'Delete the original node 60 from the right subtree. The resulting BST is valid.',
        activeNodeId: 'node_final'
      }
    ],
    treeData: {
      root: {
        id: 'node_50',
        value: '50',
        label: 'Delete Target',
        status: 'target',
        left: {
          id: 'node_30',
          value: '30',
          label: 'Left Subtree',
          status: 'normal',
          left: { id: 'node_20', value: '20', status: 'normal' },
          right: { id: 'node_40', value: '40', status: 'normal' }
        },
        right: {
          id: 'node_70',
          value: '70',
          label: 'Right Subtree',
          status: 'normal',
          left: {
            id: 'node_60',
            value: '60',
            label: 'Inorder Successor',
            status: 'successor'
          },
          right: {
            id: 'node_80',
            value: '80',
            status: 'normal'
          }
        }
      },
      legend: [
        { color: '#F43F5E', label: 'Target Node to Delete (50)' },
        { color: '#F59E0B', label: 'Inorder Successor (60)' },
        { color: '#6366F1', label: 'Regular BST Nodes' },
        { color: '#10B981', label: 'Left/Right Child Links' }
      ]
    }
  },

  // 2. TCP 3-Way Handshake
  'tcp_handshake': {
    type: 'network',
    title: 'TCP 3-Way Handshake Protocol',
    subtitle: 'Reliable Connection Establishment Sequence',
    category: 'Computer Networks',
    notes: [
      'SYN synchronizes sequence numbers between client and server.',
      'Server acknowledges client SYN and sends its own SYN in a single packet.',
      'Final ACK completes connection; both parties can now reliably exchange data.'
    ],
    networkData: {
      clientName: 'Client (Host A)',
      serverName: 'Server (Host B)',
      protocol: 'TCP / IP',
      steps: [
        {
          from: 'client',
          to: 'server',
          packet: 'Step 1: SYN',
          flags: 'SYN = 1',
          seqAck: 'Seq = 100',
          description: 'Client requests connection with an initial sequence number (ISN).',
          color: 'cyan'
        },
        {
          from: 'server',
          to: 'client',
          packet: 'Step 2: SYN + ACK',
          flags: 'SYN = 1, ACK = 1',
          seqAck: 'Seq = 300, Ack = 101',
          description: 'Server acknowledges client ISN (100+1) and sends its own ISN (300).',
          color: 'emerald'
        },
        {
          from: 'client',
          to: 'server',
          packet: 'Step 3: ACK',
          flags: 'ACK = 1',
          seqAck: 'Seq = 101, Ack = 301',
          description: 'Client acknowledges server ISN (300+1). Connection established (ESTABLISHED).',
          color: 'purple'
        }
      ]
    }
  },

  // 3. OS Process States & CPU Scheduling
  'os_scheduling': {
    type: 'flowchart',
    title: 'OS Process Lifecycle & Scheduling States',
    subtitle: 'Shortest Remaining Time First (SRTF) Preemption Flow',
    category: 'Operating Systems',
    notes: [
      'In preemptive SJF (SRTF), if a newly arrived process has a shorter remaining burst time, the CPU is preempted.',
      'Context switch saves current PCB into memory and loads new process PCB.'
    ],
    flowData: {
      steps: [
        { id: 'st_new', title: 'NEW', description: 'Process is being created and admitted to pool', type: 'start', status: 'completed' },
        { id: 'st_ready', title: 'READY QUEUE', description: 'Waiting for CPU allocation (sorted by burst time)', type: 'process', status: 'active' },
        { id: 'st_running', title: 'RUNNING', description: 'Executing instructions on CPU core', type: 'decision', status: 'active', branchLabel: 'SRTF Preemption Check' },
        { id: 'st_waiting', title: 'WAITING (I/O)', description: 'Blocked waiting for I/O event completion', type: 'process', status: 'pending' },
        { id: 'st_term', title: 'TERMINATED', description: 'Process finished execution, resources freed', type: 'end', status: 'pending' }
      ]
    }
  },

  // 4. SQL Join Venn Diagram
  'sql_joins': {
    type: 'database',
    title: 'SQL Join Venn Diagram & Result Sets',
    subtitle: 'LEFT JOIN vs INNER JOIN vs FULL OUTER JOIN with WHERE conditions',
    category: 'Database Management Systems',
    notes: [
      'LEFT JOIN returns ALL rows from Table A, plus matching rows from Table B.',
      'If no match in Table B, NULL values are filled in.',
      'Adding a WHERE TableB.col = val eliminates NULL rows, effectively making it an INNER JOIN!'
    ],
    databaseData: {
      joinType: 'left',
      tableA: { name: 'Students (A)', keys: ['Aarav (ID 1)', 'Priya (ID 2)', 'Rohan (ID 3)', 'Neha (ID 4)'] },
      tableB: { name: 'Enrollments (B)', keys: ['ID 1 -> CS201', 'ID 2 -> CS201', 'ID 3 -> CS301'] },
      matchingKeys: ['Aarav (ID 1)', 'Priya (ID 2)', 'Rohan (ID 3)'],
      explanation: 'Neha (ID 4) has no matching enrollment. LEFT JOIN retains her with NULL, while INNER JOIN removes her.'
    }
  },

  // 5. Array Pointers & Binary Search / Reverse
  'array_pointers': {
    type: 'array',
    title: 'Two-Pointer Array Reversal / Search Flow',
    subtitle: 'Step-by-step element swapping using Low & High pointers',
    category: 'Data Structures & Algorithms',
    notes: [
      'Two pointers start at opposite ends: low = 0 and high = N - 1.',
      'Swap elements at arr[low] and arr[high], then increment low and decrement high.',
      'Time complexity O(N), Space complexity O(1) in-place.'
    ],
    arrayData: {
      title: 'Array Reversal Execution State (low=1, high=3)',
      elements: [
        { index: 0, value: 50, label: 'Swapped', status: 'sorted' },
        { index: 1, value: 20, label: 'Swap Target', status: 'active', pointers: ['low (i=1)'] },
        { index: 2, value: 30, label: 'Mid', status: 'normal' },
        { index: 3, value: 40, label: 'Swap Target', status: 'active', pointers: ['high (j=3)'] },
        { index: 4, value: 10, label: 'Swapped', status: 'sorted' }
      ]
    }
  },

  // 6. Stack & Queue Operations
  'stack_queue': {
    type: 'stack_queue',
    title: 'Stack (LIFO) vs Queue (FIFO) Memory Model',
    subtitle: 'Push/Pop operations vs Enqueue/Dequeue operations',
    category: 'Data Structures',
    notes: [
      'Stack: Last-In, First-Out (LIFO). Elements inserted and removed from TOP.',
      'Queue: First-In, First-Out (FIFO). Elements inserted at REAR and removed from FRONT.'
    ],
    stackQueueData: {
      mode: 'stack',
      items: [
        { id: 'item_3', value: 'Activation Frame 3: helper()', isTop: true, status: 'push', label: 'TOP of Stack' },
        { id: 'item_2', value: 'Activation Frame 2: compute()', status: 'normal' },
        { id: 'item_1', value: 'Activation Frame 1: main()', status: 'normal', label: 'Bottom' }
      ]
    }
  }
};

// ============================================================================
// INTELLIGENT PARSER FUNCTION
// Automatically detects and returns the best visual diagram for any input
// ============================================================================

// Position-aware ASCII binary tree parser (preserves exact parent-child topology)
interface PositionedToken {
  value: string;
  col: number;
  node: TreeNode;
}

export function isAsciiTreeText(raw: string): boolean {
  if (!raw || !raw.includes('\n')) return false;
  if (/[{};]|#include|\bdef\s+\w+\s*\(|\breturn\s+/.test(raw)) return false;
  const lines = raw.split('\n').filter((l) => l.trim().length > 0);
  const hasConnectorLine = lines.some((l) => /^\s*[\\/|\s\-_+]+\s*$/.test(l) && (l.includes('/') || l.includes('\\')));
  const hasNodeLine = lines.some((l) => /\w+/.test(l) && !/^\s*[\\/|\s\-_+]+\s*$/.test(l));
  return hasConnectorLine && hasNodeLine;
}

export function parseAsciiTree(rawText: string): TreeNode | null {
  const allLines = rawText
    .replace(/^\n+|\s+$/g, '')
    .split('\n')
    .filter((l) => {
      const t = l.trim();
      return !t.startsWith('```') && !/^ascii\b|^tree\s*:/i.test(t);
    });

  const isConnectorLine = (l: string) =>
    /^\s*[\\/|\s\-_+]+\s*$/.test(l) && (l.includes('/') || l.includes('\\'));
  const isProseSentence = (l: string) =>
    l.trim().endsWith(':') ||
    /\b(?:deleting|insert|replace|copy|where|step|example|therefore|successor)\b/i.test(l);

  const firstConnIdx = allLines.findIndex(isConnectorLine);
  if (firstConnIdx <= 0) return null;

  // Walk upward 1 node line for root, and downward through contiguous tree lines
  const startIdx = isProseSentence(allLines[firstConnIdx - 1]) ? firstConnIdx : firstConnIdx - 1;
  const rawLines: string[] = [];
  for (let i = startIdx; i < allLines.length; i++) {
    const line = allLines[i];
    if (line.trim().length === 0) break;
    if (i > firstConnIdx && isProseSentence(line)) break;
    rawLines.push(line);
  }

  if (rawLines.length < 2) return null;

  // Group into node lines and connector lines between them
  const levels: { nodes: PositionedToken[]; connectorLine?: string }[] = [];

  for (const line of rawLines) {
    const isConnector = /^\s*[\\/|\s\-_+]+\s*$/.test(line) && (line.includes('/') || line.includes('\\'));
    if (isConnector) {
      if (levels.length > 0 && !levels[levels.length - 1].connectorLine) {
        levels[levels.length - 1].connectorLine = line;
      }
      continue;
    }

    const tokens: PositionedToken[] = [];
    const regex = /\[([^\]]+)\]|([A-Za-z0-9_.\-+]+)/g;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(line)) !== null) {
      const val = (match[1] ?? match[2] ?? '').trim();
      if (!val) continue;
      const centerCol = match.index + match[0].length / 2;
      tokens.push({
        value: val,
        col: centerCol,
        node: {
          id: `node_${levels.length}_${tokens.length}_${val}`,
          value: val,
          status: levels.length === 0 ? 'root' : 'normal',
          label: levels.length === 0 ? `Root (${val})` : undefined,
        },
      });
    }
    if (tokens.length > 0) {
      levels.push({ nodes: tokens });
    }
  }

  if (levels.length === 0 || levels[0].nodes.length === 0) return null;

  // If line 1 had leading whitespace accidentally stripped, re-center single root over its connector line
  if (levels[0].nodes.length === 1 && levels[0].nodes[0].col < 2 && levels[0].connectorLine) {
    const conn = levels[0].connectorLine;
    const firstSlash = conn.search(/[/\\]/);
    const lastSlash = Math.max(conn.lastIndexOf('/'), conn.lastIndexOf('\\'));
    if (firstSlash >= 0 && lastSlash >= firstSlash) {
      levels[0].nodes[0].col = (firstSlash + lastSlash) / 2;
    }
  }

  for (let i = 0; i < levels.length - 1; i++) {
    const parents = levels[i].nodes;
    const children = levels[i + 1].nodes;
    const conn = levels[i].connectorLine || '';

    // Find slash centers on connector line if available
    const slashes: { type: 'left' | 'right'; col: number }[] = [];
    for (let c = 0; c < conn.length; c++) {
      if (conn[c] === '/') slashes.push({ type: 'left', col: c });
      if (conn[c] === '\\') slashes.push({ type: 'right', col: c });
    }

    for (const child of children) {
      // Find matching slash near child column
      let chosenSlash: { type: 'left' | 'right'; col: number } | null = null;
      if (slashes.length > 0) {
        chosenSlash = slashes.reduce((best, s) =>
          Math.abs(s.col - child.col) < Math.abs(best.col - child.col) ? s : best
        );
      }

      // Pick nearest parent matching slash direction if possible
      let bestParent = parents[0];
      let bestDist = Infinity;

      for (const p of parents) {
        const dist = Math.abs(p.col - child.col);
        const dirOk =
          !chosenSlash ||
          (chosenSlash.type === 'left' && p.col >= child.col - 1.5) ||
          (chosenSlash.type === 'right' && p.col <= child.col + 1.5);
        const score = dirOk ? dist : dist + 100;
        if (score < bestDist) {
          bestDist = score;
          bestParent = p;
        }
      }

      const goesLeft = chosenSlash ? chosenSlash.type === 'left' : child.col < bestParent.col;
      if (goesLeft && !bestParent.node.left) {
        bestParent.node.left = child.node;
      } else if (!goesLeft && !bestParent.node.right) {
        bestParent.node.right = child.node;
      } else if (!bestParent.node.left) {
        bestParent.node.left = child.node;
      } else if (!bestParent.node.right) {
        bestParent.node.right = child.node;
      }
    }
  }

  return levels[0].nodes[0].node;
}

export function detectOrParseDiagram(
  rawInput?: string,
  topicContext?: string,
  subjectContext?: string
): UniversalDiagramData | null {
  const text = (rawInput || '').replace(/^\n+|\s+$/g, '');
  const trimmed = text.trim();
  const topic = (topicContext || '').toLowerCase();
  const subject = (subjectContext || '').toLowerCase();

  // 1. Check if rawInput is valid JSON representation of UniversalDiagramData
  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed.type && parsed.title) {
        return parsed as UniversalDiagramData;
      }
    } catch (e) {}
  }

  // 2. Check if text represents an ASCII binary tree (fenced or plain)
  if (isAsciiTreeText(text)) {
    const parsedRoot = parseAsciiTree(text);
    if (parsedRoot) {
      const leftLabel = parsedRoot.left ? String(parsedRoot.left.value) : 'none';
      const rightLabel = parsedRoot.right ? String(parsedRoot.right.value) : 'none';
      return {
        type: 'tree',
        title: 'Binary Tree Structure',
        subtitle: `Root: ${parsedRoot.value} | Left: ${leftLabel} | Right: ${rightLabel}`,
        category: subjectContext || 'Data Structures',
        rawAscii: text,
        notes: [
          'Parent-child hierarchy parsed directly from tree branch structure.',
          'Click any node in the diagram to inspect its subtree connections.',
        ],
        treeData: {
          root: parsedRoot,
        },
      };
    }
  }

  // 3. Check for explicit topic matches (from doubt cards or explicit context)
  if (topic) {
    if (topic.includes('binary search tree') || topic.includes('bst') || topic.includes('tree deletion')) {
      return PRESET_DIAGRAMS['bst_deletion'];
    }

    if (topic.includes('tcp') || topic.includes('udp') || topic.includes('handshake')) {
      return PRESET_DIAGRAMS['tcp_handshake'];
    }

    if (topic.includes('scheduling') || topic.includes('srtf') || topic.includes('shortest remaining')) {
      return PRESET_DIAGRAMS['os_scheduling'];
    }

    if (topic.includes('join') || topic.includes('sql')) {
      return PRESET_DIAGRAMS['sql_joins'];
    }

    if (topic.includes('reverse') || topic.includes('two pointer') || topic.includes('array pointer')) {
      return PRESET_DIAGRAMS['array_pointers'];
    }

    if (topic.includes('stack') || topic.includes('queue') || topic.includes('lifo') || topic.includes('fifo')) {
      return PRESET_DIAGRAMS['stack_queue'];
    }
  }

  // 4. If subject is explicitly provided and matches a known visual preset
  if (subject && subject.includes('data structure') && topic.includes('tree')) {
    return PRESET_DIAGRAMS['bst_deletion'];
  }

  // Do NOT fallback to os_scheduling or inject unsolicited execution diagrams
  return null;
}
