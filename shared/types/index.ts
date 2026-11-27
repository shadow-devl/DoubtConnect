export type Role = 'student' | 'helper';

export type AvailabilityStatus = 'available' | 'available_soon' | 'busy' | 'offline';

export type SessionFormat = 'online' | 'in_person' | 'both';

export type UrgencyLevel = 'low' | 'medium' | 'high';

export type DoubtStatus = 'open' | 'in_progress' | 'answered' | 'resolved';

export type RequestStatus =
  | 'pending'
  | 'accepted'
  | 'declined'
  | 'in_progress'
  | 'answered'
  | 'resolved'
  | 'cancelled';

export type BookingStatus = 'pending' | 'accepted' | 'declined' | 'in_progress' | 'completed' | 'cancelled';

export interface WeeklyDaySlot {
  id: string;
  day: string;
  enabled: boolean;
  timeRange: string;
}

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
  isCurrentUser?: boolean;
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
  attachmentName?: string;
  attachmentSize?: number;
  assignedHelperId?: string;
  assignedHelperName?: string;
  responses: DoubtResponse[];
  tags: string[];
}

export interface HelpRequest {
  id: string;
  doubtId?: string;
  sessionId?: string;
  title: string;
  description: string;
  subject: string;
  topic: string;
  studentId: string;
  studentName: string;
  studentAvatar?: string;
  helperId?: string;
  helperName?: string;
  helperAvatar?: string;
  preferredFormat: SessionFormat;
  urgency?: UrgencyLevel;
  whatTried?: string;
  whereStuck?: string;
  requestedDate?: string;
  requestedTimeSlot?: string;
  durationMinutes?: number;
  status: RequestStatus;
  declineReason?: string;
  attachmentName?: string;
  attachmentSize?: number;
  imageAttachment?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SessionChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  role: Role;
  text: string;
  time: string;
  attachment?: { name: string; size: string; dataUrl?: string };
}

export interface SessionResource {
  id: string;
  name: string;
  size: string;
  uploadedBy: string;
  type: 'image' | 'code' | 'doc';
  dataUrl?: string;
}

export interface Session {
  id: string;
  requestId?: string;
  doubtId?: string;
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
  notes?: string;
  sharedCode?: string;
  sharedCodeLanguage?: string;
  feedbackRating?: number;
  feedbackComment?: string;
  status: BookingStatus;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
}

export type NotificationType =
  | 'new_request'
  | 'request_accepted'
  | 'request_declined'
  | 'new_message'
  | 'session_scheduled'
  | 'session_reminder'
  | 'session_cancelled'
  | 'new_response'
  | 'session_completed'
  | 'new_feedback';

export type TeachingResourceCategory = 'explanation' | 'notes' | 'code' | 'resource';

export interface TeachingResource {
  id: string;
  mentorId: string;
  mentorName: string;
  title: string;
  category: TeachingResourceCategory;
  subject: string;
  topic: string;
  content: string;
  codeSnippet?: string;
  codeLanguage?: string;
  resourceUrl?: string;
  attachmentName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserSettings {
  notificationsEnabled: boolean;
  sessionReminders: boolean;
  feedbackAlerts: boolean;
  reducedMotion: boolean;
  largeText: boolean;
  showAvailabilityPublicly: boolean;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  targetDoubtId?: string;
  targetRequestId?: string;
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
  bio: string;
  subjectsOfInterest: string[];
  expertise: string[];
  preferredFormat: SessionFormat;
  availabilityStatus: AvailabilityStatus;
  availableSlots: string[];
  weeklySchedule: WeeklyDaySlot[];
}
