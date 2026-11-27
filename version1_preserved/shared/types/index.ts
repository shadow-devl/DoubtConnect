export type Role = 'student' | 'helper';

export type AvailabilityStatus = 'available' | 'available_soon' | 'busy' | 'offline';

export type SessionFormat = 'online' | 'in_person' | 'both';

export type UrgencyLevel = 'low' | 'medium' | 'high';

export type DoubtStatus = 'open' | 'in_progress' | 'answered' | 'resolved';

export type BookingStatus = 'pending' | 'accepted' | 'declined' | 'completed' | 'cancelled';

export interface Helper {
  id: string;
  name: string;
  avatar: string;
  department: string;
  year: string;
  rating: number;
  reviewCount: number;
  completedSessions: number;
  subjects: string[];
  topics: string[];
  bio: string;
  availabilityStatus: AvailabilityStatus;
  availabilityText: string;
  preferredFormat: SessionFormat;
  languages: string[];
  availableSlots: string[];
  availableDays: number[]; // 0-6 (Sun-Sat)
  badges: string[];
  matchReasons?: string[];
  matchScore?: number;
}

export interface FollowUpQuestion {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: Role;
  content: string;
  createdAt: string;
}

export interface DoubtResponse {
  id: string;
  doubtId: string;
  authorId: string;
  authorName: string;
  authorRole: Role;
  authorSubjectTag?: string;
  authorAvatar?: string;
  content: string;
  steps?: string[];
  exampleDiagram?: string;
  codeSnippet?: string;
  helpfulVotes: number;
  userVotedHelpful?: boolean;
  createdAt: string;
  followUps: FollowUpQuestion[];
}

export interface Doubt {
  id: string;
  title: string;
  subject: string;
  topic: string;
  description: string;
  whatTried: string;
  whereStuck: string;
  urgency: UrgencyLevel;
  preferredFormat: SessionFormat;
  status: DoubtStatus;
  authorId: string;
  authorName: string;
  isAnonymous: boolean;
  createdAt: string;
  updatedAt: string;
  codeSnippet?: string;
  imageAttachment?: string;
  assignedHelperId?: string;
  assignedHelperName?: string;
  responses: DoubtResponse[];
  tags: string[];
}

export interface Session {
  id: string;
  helperId: string;
  helperName: string;
  helperAvatar?: string;
  studentId: string;
  studentName: string;
  studentAvatar?: string;
  subject: string;
  topic: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "8:00 PM"
  durationMinutes: number;
  format: 'online' | 'in_person';
  locationOrLink: string;
  description?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'response' | 'booking_accepted' | 'booking_request' | 'reminder' | 'resolved';
  targetDoubtId?: string;
  targetSessionId?: string;
  read: boolean;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  department: string;
  year: string;
  subjectsOfInterest: string[];
}
