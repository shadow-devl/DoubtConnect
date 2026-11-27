import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Helper,
  Doubt,
  HelpRequest,
  Session,
  SessionChatMessage,
  NotificationItem,
  Role,
  UserProfile,
  DoubtStatus,
  BookingStatus,
  AvailabilityStatus,
  SessionFormat,
  WeeklyDaySlot,
  TeachingResource,
  UserSettings,
} from '@shared/types';
import {
  INITIAL_HELPERS,
  INITIAL_DOUBTS,
  INITIAL_HELP_REQUESTS,
  INITIAL_SESSIONS,
  INITIAL_SESSION_CHATS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TEACHING_RESOURCES,
} from '../data/mockData';
import { INITIAL_USER_PROFILE } from '@shared/constants';

export type ViewType =
  | 'dashboard'
  | 'find-helpers'
  | 'ask-doubt'
  | 'matching-suggestions'
  | 'doubt-board'
  | 'my-doubts'
  | 'sessions'
  | 'conduct-session'
  | 'helper-dashboard'
  | 'incoming-requests'
  | 'availability'
  | 'teaching-hub'
  | 'doubt-detail'
  | 'profile'
  | 'ai-helper';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface AppContextType {
  // Navigation & Role
  currentView: ViewType;
  currentRole: Role;
  setCurrentView: (view: ViewType, payload?: { doubtId?: string; helperId?: string; sessionId?: string }) => void;
  setRole: (role: Role) => void;
  conductSession: (sessionId?: string) => void;
  roleModalOpen: boolean;
  setRoleModalOpen: (open: boolean) => void;
  aiFullPage: boolean;
  setAiFullPage: (full: boolean) => void;
  openAiInNewPage: () => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;

  // Theme
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // Selected Entities
  selectedDoubtId: string | null;
  selectedHelperId: string | null;
  selectedSessionId: string | null;
  lastCreatedDoubtId: string | null;
  setSelectedDoubtId: (id: string | null) => void;
  setSelectedHelperId: (id: string | null) => void;
  setSelectedSessionId: (id: string | null) => void;

  // Domain Entities
  user: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  helpers: Helper[];
  doubts: Doubt[];
  helpRequests: HelpRequest[];
  sessions: Session[];
  sessionChats: Record<string, SessionChatMessage[]>;
  notifications: NotificationItem[];
  unreadNotificationCount: number;

  // Doubt Actions
  addDoubt: (doubt: Omit<Doubt, 'id' | 'createdAt' | 'updatedAt' | 'responses' | 'status'>) => Promise<string>;
  addResponseToDoubt: (
    doubtId: string,
    data: { content: string; steps?: string[]; codeSnippet?: string; exampleDiagram?: string }
  ) => void;
  addFollowUp: (doubtId: string, responseId: string, content: string) => void;
  toggleHelpfulVote: (doubtId: string, responseId: string) => void;
  updateDoubtStatus: (doubtId: string, status: DoubtStatus) => void;

  // Help Request Actions
  createHelpRequest: (data: {
    helperId: string;
    doubtId?: string;
    title: string;
    description: string;
    subject: string;
    topic: string;
    date: string;
    timeSlot: string;
    durationMinutes: number;
    format: 'online' | 'in_person';
  }) => Promise<{ requestId: string; sessionId: string } | null>;
  acceptHelpRequest: (
    requestId: string,
    schedule: { date: string; timeSlot: string; durationMinutes: number; format: 'online' | 'in_person'; notes?: string }
  ) => Promise<boolean>;
  declineHelpRequest: (requestId: string, reason?: string) => Promise<boolean>;
  cancelHelpRequest: (requestId: string) => Promise<boolean>;

  // Session Actions
  updateSessionStatus: (sessionId: string, status: BookingStatus) => Promise<boolean>;
  updateSessionWorkspace: (
    sessionId: string,
    updates: Partial<Pick<Session, 'notes' | 'sharedCode' | 'sharedCodeLanguage'>>
  ) => void;
  addSessionChatMessage: (
    sessionId: string,
    msg: Omit<SessionChatMessage, 'id' | 'time'>
  ) => void;
  completeSession: (
    sessionId: string,
    payload: { feedbackRating?: number; feedbackComment?: string; notes?: string; sharedCode?: string }
  ) => void;

  // Availability Actions
  updateMyAvailability: (updates: {
    availabilityStatus: AvailabilityStatus;
    preferredFormat?: SessionFormat;
    expertise?: string[];
    availableSlots?: string[];
    weeklySchedule?: WeeklyDaySlot[];
  }) => Promise<boolean>;

  // Notifications
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Teaching Hub (Helper Mode)
  teachingResources: TeachingResource[];
  addTeachingResource: (
    resource: Omit<TeachingResource, 'id' | 'mentorId' | 'mentorName' | 'createdAt' | 'updatedAt'>
  ) => void;
  updateTeachingResource: (id: string, updates: Partial<TeachingResource>) => void;
  deleteTeachingResource: (id: string) => void;

  // Centralized Settings
  settings: UserSettings;
  updateSettings: (updates: Partial<UserSettings>) => void;

  // Demo Control
  resetDemoData: () => void;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'doubtconnect_state_v3';
const PROFILE_STORAGE_KEY = 'doubtconnect_user_profile_v3';
const ROLE_STORAGE_KEY = 'doubtconnect_role_v3';
const SETTINGS_STORAGE_KEY = 'doubtconnect_settings_v3';

const DEFAULT_SETTINGS: UserSettings = {
  notificationsEnabled: true,
  sessionReminders: true,
  feedbackAlerts: true,
  reducedMotion: false,
  largeText: false,
  showAvailabilityPublicly: true,
};

function getAvailabilityText(status: AvailabilityStatus): string {
  switch (status) {
    case 'available':
      return 'Available now';
    case 'available_soon':
      return 'Available in 30 mins';
    case 'busy':
      return 'In a session';
    default:
      return 'Offline';
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Active Role (one-time prompt only if never selected)
  const [currentRole, setCurrentRole] = useState<Role>(() => {
    try {
      const savedRole = localStorage.getItem(ROLE_STORAGE_KEY);
      if (savedRole === 'student' || savedRole === 'helper') return savedRole;
    } catch {}
    return 'student';
  });

  const isStandaloneAiFromUrl = (() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('view') === 'ai-helper';
    } catch {
      return false;
    }
  })();

  const [roleModalOpen, setRoleModalOpen] = useState<boolean>(() => {
    try {
      if (isStandaloneAiFromUrl) return false;
      return !localStorage.getItem(ROLE_STORAGE_KEY);
    } catch {
      return false;
    }
  });

  // Single unified authenticated user profile preserved across role switches and demo resets
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_USER_PROFILE, ...JSON.parse(saved) };
      }
    } catch {}
    return INITIAL_USER_PROFILE;
  });

  const [aiFullPage, setAiFullPage] = useState<boolean>(isStandaloneAiFromUrl);

  const [currentView, setCurrentViewState] = useState<ViewType>(() => {
    if (isStandaloneAiFromUrl) return 'ai-helper';
    return currentRole === 'helper' ? 'helper-dashboard' : 'dashboard';
  });
  const [selectedDoubtId, setSelectedDoubtId] = useState<string | null>('doubt_bst_deletion');
  const [selectedHelperId, setSelectedHelperId] = useState<string | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>('sess_1');
  const [lastCreatedDoubtId, setLastCreatedDoubtId] = useState<string | null>('doubt_bst_deletion');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Persisted domain datasets
  const loadInitialState = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  };
  const persisted = loadInitialState();

  const [helpers, setHelpers] = useState<Helper[]>(persisted?.helpers || INITIAL_HELPERS);
  const [doubts, setDoubts] = useState<Doubt[]>(persisted?.doubts || INITIAL_DOUBTS);
  const [helpRequests, setHelpRequests] = useState<HelpRequest[]>(
    persisted?.helpRequests || INITIAL_HELP_REQUESTS
  );
  const [sessions, setSessions] = useState<Session[]>(persisted?.sessions || INITIAL_SESSIONS);
  const [sessionChats, setSessionChats] = useState<Record<string, SessionChatMessage[]>>(
    persisted?.sessionChats || INITIAL_SESSION_CHATS
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    persisted?.notifications || INITIAL_NOTIFICATIONS
  );
  const [teachingResources, setTeachingResources] = useState<TeachingResource[]>(
    persisted?.teachingResources || INITIAL_TEACHING_RESOURCES
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(persisted?.theme || 'light');
  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch {}
    return DEFAULT_SETTINGS;
  });
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Persist domain state
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          helpers,
          doubts,
          helpRequests,
          sessions,
          sessionChats,
          notifications,
          teachingResources,
          theme,
        })
      );
    } catch (e) {
      console.warn('Failed to persist state:', e);
    }
  }, [helpers, doubts, helpRequests, sessions, sessionChats, notifications, teachingResources, theme]);

  // Persist user profile separately so Reset Demo preserves real user data
  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {}
  }, [settings]);

  // Sync HTML theme & accessibility classes
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.classList.toggle('reduce-motion', settings.reducedMotion);
    root.classList.toggle('text-large', settings.largeText);
  }, [theme, settings.reducedMotion, settings.largeText]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Deduplicated notification helper
  const pushNotification = (notif: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>) => {
    setNotifications((prev) => {
      const recentDuplicate = prev.find(
        (n) =>
          n.type === notif.type &&
          n.userId === notif.userId &&
          n.targetRequestId === notif.targetRequestId &&
          n.targetSessionId === notif.targetSessionId &&
          n.targetDoubtId === notif.targetDoubtId &&
          Date.now() - new Date(n.createdAt).getTime() < 5000
      );
      if (recentDuplicate) return prev;

      const created: NotificationItem = {
        ...notif,
        id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        read: false,
        createdAt: new Date().toISOString(),
      };
      return [created, ...prev];
    });
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => {
      const next: UserProfile = { ...prev, ...updates };
      // Keep user's helper listing synced in Find Helpers
      setHelpers((prevHelpers) =>
        prevHelpers.map((h) =>
          h.id === next.id || h.isCurrentUser
            ? {
                ...h,
                name: next.name,
                avatar: next.avatar,
                department: next.department,
                year: next.year,
                bio: next.bio,
                subjects: next.subjectsOfInterest,
                topics: next.expertise,
                preferredFormat: next.preferredFormat,
                availabilityStatus: next.availabilityStatus,
                availabilityText: getAvailabilityText(next.availabilityStatus),
                availableSlots: next.availableSlots,
              }
            : h
        )
      );
      // Sync user name on their own doubts, requests, and sessions
      if (updates.name || updates.avatar) {
        setDoubts((prevD) =>
          prevD.map((d) =>
            d.authorId === next.id && !d.isAnonymous ? { ...d, authorName: next.name } : d
          )
        );
        setHelpRequests((prevR) =>
          prevR.map((r) => ({
            ...r,
            studentName: r.studentId === next.id ? next.name : r.studentName,
            studentAvatar: r.studentId === next.id ? next.avatar : r.studentAvatar,
            helperName: r.helperId === next.id ? next.name : r.helperName,
            helperAvatar: r.helperId === next.id ? next.avatar : r.helperAvatar,
          }))
        );
        setSessions((prevS) =>
          prevS.map((s) => ({
            ...s,
            studentName: s.studentId === next.id ? next.name : s.studentName,
            studentAvatar: s.studentId === next.id ? next.avatar : s.studentAvatar,
            helperName: s.helperId === next.id ? next.name : s.helperName,
            helperAvatar: s.helperId === next.id ? next.avatar : s.helperAvatar,
          }))
        );
      }
      return next;
    });
    showToast('Profile updated across your account.', 'success');
  };

  const setCurrentView = (
    view: ViewType,
    payload?: { doubtId?: string; helperId?: string; sessionId?: string }
  ) => {
    // Role-based route guards
    const helperOnlyViews: ViewType[] = ['helper-dashboard', 'incoming-requests', 'availability', 'teaching-hub'];
    const studentOnlyViews: ViewType[] = ['ask-doubt', 'find-helpers', 'my-doubts', 'matching-suggestions'];

    if (currentRole === 'student' && helperOnlyViews.includes(view)) {
      showToast('Switch to Helper Mode (Peer Mentor) to access mentor tools.', 'warning');
      return;
    }
    if (currentRole === 'helper' && studentOnlyViews.includes(view)) {
      showToast('Switch to Student Mode (Learner) to access student tools.', 'warning');
      return;
    }

    if (payload?.doubtId) setSelectedDoubtId(payload.doubtId);
    if (payload?.helperId) setSelectedHelperId(payload.helperId);
    if (payload?.sessionId) setSelectedSessionId(payload.sessionId);

    if (view !== 'ai-helper') {
      setAiFullPage(false);
      try {
        if (window.location.search.includes('view=ai-helper')) {
          window.history.replaceState({}, '', window.location.pathname);
        }
      } catch {}
    }

    setCurrentViewState(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAiInNewPage = () => {
    try {
      const url = `${window.location.origin}${window.location.pathname}?view=ai-helper&standalone=1`;
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      if (!opened) {
        showToast('Please allow pop-ups in your browser to open AI Study Assistant in a new page.', 'warning');
      }
    } catch {
      showToast('Unable to open a new browser page.', 'warning');
    }
  };

  const conductSession = (sessionId?: string) => {
    const targetId =
      sessionId ||
      sessions.find(
        (s) =>
          (currentRole === 'helper' ? s.helperId === user.id : s.studentId === user.id) &&
          (s.status === 'accepted' || s.status === 'in_progress')
      )?.id;

    if (!targetId) {
      setSelectedSessionId(null);
      setCurrentViewState('conduct-session');
      return;
    }

    const target = sessions.find((s) => s.id === targetId);
    if (!target || !['accepted', 'in_progress'].includes(target.status)) {
      showToast('Only accepted sessions can be joined.', 'warning');
      return;
    }

    // Mark session in progress and update helper availability to In a Session ('busy')
    setSessions((prev) =>
      prev.map((s) =>
        s.id === targetId
          ? { ...s, status: 'in_progress', startedAt: s.startedAt || new Date().toISOString() }
          : s
      )
    );
    if (target.requestId) {
      setHelpRequests((prev) =>
        prev.map((r) => (r.id === target.requestId ? { ...r, status: 'in_progress', updatedAt: new Date().toISOString() } : r))
      );
    }
    setHelpers((prev) =>
      prev.map((h) =>
        h.id === target.helperId
          ? { ...h, availabilityStatus: 'busy', availabilityText: getAvailabilityText('busy') }
          : h
      )
    );
    if (target.helperId === user.id) {
      setUser((prev) => ({ ...prev, availabilityStatus: 'busy' }));
    }

    setSelectedSessionId(targetId);
    setCurrentViewState('conduct-session');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setRole = (role: Role) => {
    setCurrentRole(role);
    setUser((prev) => ({ ...prev, role }));
    try {
      localStorage.setItem(ROLE_STORAGE_KEY, role);
    } catch {}
    if (role === 'helper') {
      setCurrentViewState('helper-dashboard');
      showToast(`Switched to Helper Mode as ${user.name}`, 'info');
    } else {
      setCurrentViewState('dashboard');
      showToast(`Switched to Student Mode as ${user.name}`, 'info');
    }
  };

  const addDoubt = async (
    doubtData: Omit<Doubt, 'id' | 'createdAt' | 'updatedAt' | 'responses' | 'status'>
  ): Promise<string> => {
    // Validate on backend API
    try {
      const res = await fetch('/api/doubts/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: doubtData.title,
          subject: doubtData.subject,
          topic: doubtData.topic,
          description: doubtData.description,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Doubt validation failed.');
      }
    } catch (err: any) {
      if (err.message && !err.message.includes('Failed to fetch')) {
        showToast(err.message, 'warning');
        throw err;
      }
    }

    const now = new Date().toISOString();
    const newId = `doubt_${Date.now()}`;
    const newDoubt: Doubt = {
      ...doubtData,
      id: newId,
      status: 'open',
      createdAt: now,
      updatedAt: now,
      responses: [],
      tags: [doubtData.subject, doubtData.topic].filter(Boolean),
    };

    const reqId = `req_${Date.now()}`;
    const newRequest: HelpRequest = {
      id: reqId,
      doubtId: newId,
      title: newDoubt.title,
      description: newDoubt.description,
      subject: newDoubt.subject,
      topic: newDoubt.topic,
      studentId: user.id,
      studentName: newDoubt.isAnonymous ? 'Anonymous Student' : user.name,
      studentAvatar: user.avatar,
      preferredFormat: newDoubt.preferredFormat,
      urgency: newDoubt.urgency,
      whatTried: newDoubt.whatTried,
      whereStuck: newDoubt.whereStuck,
      status: 'pending',
      attachmentName: newDoubt.attachmentName,
      attachmentSize: newDoubt.attachmentSize,
      imageAttachment: newDoubt.imageAttachment,
      createdAt: now,
      updatedAt: now,
    };

    setDoubts((prev) => [newDoubt, ...prev]);
    setHelpRequests((prev) => [newRequest, ...prev]);
    setLastCreatedDoubtId(newId);
    setSelectedDoubtId(newId);

    showToast('Your doubt has been submitted!', 'success');
    return newId;
  };

  const addResponseToDoubt = (
    doubtId: string,
    data: { content: string; steps?: string[]; codeSnippet?: string; exampleDiagram?: string }
  ) => {
    const targetDoubt = doubts.find((d) => d.id === doubtId);
    if (!targetDoubt) return;

    const now = new Date().toISOString();
    const newResponse = {
      id: `resp_${Date.now()}`,
      doubtId,
      authorId: user.id,
      authorName: user.name,
      authorRole: currentRole,
      authorSubjectTag: targetDoubt.subject,
      authorAvatar: user.avatar,
      content: data.content,
      steps: data.steps,
      codeSnippet: data.codeSnippet,
      exampleDiagram: data.exampleDiagram,
      helpfulVotes: 0,
      userVotedHelpful: false,
      createdAt: now,
      followUps: [],
    };

    setDoubts((prev) =>
      prev.map((d) =>
        d.id === doubtId
          ? {
              ...d,
              status: d.status === 'resolved' ? 'resolved' : 'answered',
              assignedHelperId: currentRole === 'helper' ? user.id : d.assignedHelperId,
              assignedHelperName: currentRole === 'helper' ? user.name : d.assignedHelperName,
              updatedAt: now,
              responses: [...d.responses, newResponse],
            }
          : d
      )
    );

    setHelpRequests((prev) =>
      prev.map((r) =>
        r.doubtId === doubtId && r.status !== 'resolved'
          ? {
              ...r,
              status: 'answered',
              helperId: currentRole === 'helper' ? user.id : r.helperId,
              helperName: currentRole === 'helper' ? user.name : r.helperName,
              updatedAt: now,
            }
          : r
      )
    );

    pushNotification({
      userId: targetDoubt.authorId,
      title: 'New Explanation Received',
      message: `${user.name} shared an explanation for "${targetDoubt.title}".`,
      type: 'new_response',
      targetDoubtId: doubtId,
    });

    showToast('Explanation submitted!', 'success');
  };

  const addFollowUp = (doubtId: string, responseId: string, content: string) => {
    const newFollowUp = {
      id: `fu_${Date.now()}`,
      authorId: user.id,
      authorName: user.name,
      authorRole: currentRole,
      content,
      createdAt: new Date().toISOString(),
    };

    setDoubts((prev) =>
      prev.map((d) =>
        d.id === doubtId
          ? {
              ...d,
              responses: d.responses.map((r) =>
                r.id === responseId ? { ...r, followUps: [...r.followUps, newFollowUp] } : r
              ),
            }
          : d
      )
    );
    showToast('Follow-up posted.', 'info');
  };

  const toggleHelpfulVote = (doubtId: string, responseId: string) => {
    setDoubts((prev) =>
      prev.map((d) =>
        d.id === doubtId
          ? {
              ...d,
              responses: d.responses.map((r) => {
                if (r.id === responseId) {
                  const voted = !r.userVotedHelpful;
                  return {
                    ...r,
                    userVotedHelpful: voted,
                    helpfulVotes: voted ? r.helpfulVotes + 1 : Math.max(0, r.helpfulVotes - 1),
                  };
                }
                return r;
              }),
            }
          : d
      )
    );
  };

  const updateDoubtStatus = (doubtId: string, status: DoubtStatus) => {
    const now = new Date().toISOString();
    setDoubts((prev) =>
      prev.map((d) => (d.id === doubtId ? { ...d, status, updatedAt: now } : d))
    );
    setHelpRequests((prev) =>
      prev.map((r) =>
        r.doubtId === doubtId
          ? { ...r, status: status === 'resolved' ? 'resolved' : status === 'answered' ? 'answered' : 'in_progress', updatedAt: now }
          : r
      )
    );
    if (status === 'resolved') {
      showToast('Doubt marked as resolved!', 'success');
    }
  };

  const createHelpRequest: AppContextType['createHelpRequest'] = async (data) => {
    try {
      const res = await fetch('/api/requests/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create', requesterRole: currentRole }),
      });
      if (!res.ok) {
        const err = await res.json();
        showToast(err.error || 'Cannot submit request.', 'warning');
        return null;
      }
    } catch {}

    const targetHelper = helpers.find((h) => h.id === data.helperId);
    if (!targetHelper) return null;

    const now = new Date().toISOString();
    const requestId = `req_${Date.now()}`;
    const sessionId = `sess_${Date.now()}`;

    const newSession: Session = {
      id: sessionId,
      requestId,
      doubtId: data.doubtId,
      helperId: targetHelper.id,
      helperName: targetHelper.name,
      helperAvatar: targetHelper.avatar,
      studentId: user.id,
      studentName: user.name,
      studentAvatar: user.avatar,
      subject: data.subject,
      topic: data.topic,
      date: data.date,
      timeSlot: data.timeSlot,
      durationMinutes: data.durationMinutes,
      format: data.format,
      locationOrLink: data.format === 'online' ? 'Integrated Session Workspace' : 'Central Library Study Room',
      description: data.description,
      status: 'pending',
      createdAt: now,
    };

    const newReq: HelpRequest = {
      id: requestId,
      doubtId: data.doubtId,
      sessionId,
      title: data.title,
      description: data.description,
      subject: data.subject,
      topic: data.topic,
      studentId: user.id,
      studentName: user.name,
      studentAvatar: user.avatar,
      helperId: targetHelper.id,
      helperName: targetHelper.name,
      helperAvatar: targetHelper.avatar,
      preferredFormat: data.format,
      requestedDate: data.date,
      requestedTimeSlot: data.timeSlot,
      durationMinutes: data.durationMinutes,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    };

    setSessions((prev) => [newSession, ...prev]);
    setHelpRequests((prev) => [newReq, ...prev]);

    pushNotification({
      userId: targetHelper.id,
      title: 'New Help Request',
      message: `${user.name} requested help on "${data.title}" (${data.date} at ${data.timeSlot}).`,
      type: 'new_request',
      targetRequestId: requestId,
      targetSessionId: sessionId,
    });

    showToast(`Help request sent to ${targetHelper.name}!`, 'success');
    return { requestId, sessionId };
  };

  const acceptHelpRequest: AppContextType['acceptHelpRequest'] = async (requestId, schedule) => {
    const req = helpRequests.find((r) => r.id === requestId);
    if (!req) return false;

    try {
      const res = await fetch('/api/requests/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestId,
          action: 'accept',
          requesterRole: currentRole,
          currentStatus: req.status,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        showToast(err.error || 'Action denied.', 'warning');
        return false;
      }
    } catch {}

    const now = new Date().toISOString();
    let sessionId = req.sessionId;

    if (sessionId) {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                helperId: user.id,
                helperName: user.name,
                helperAvatar: user.avatar,
                date: schedule.date,
                timeSlot: schedule.timeSlot,
                durationMinutes: schedule.durationMinutes,
                format: schedule.format,
                locationOrLink:
                  schedule.format === 'online' ? 'Integrated Session Workspace' : 'Central Library Room',
                notes: schedule.notes || s.notes,
                status: 'accepted',
              }
            : s
        )
      );
    } else {
      sessionId = `sess_${Date.now()}`;
      const createdSession: Session = {
        id: sessionId,
        requestId,
        doubtId: req.doubtId,
        helperId: user.id,
        helperName: user.name,
        helperAvatar: user.avatar,
        studentId: req.studentId,
        studentName: req.studentName,
        studentAvatar: req.studentAvatar,
        subject: req.subject,
        topic: req.topic,
        date: schedule.date,
        timeSlot: schedule.timeSlot,
        durationMinutes: schedule.durationMinutes,
        format: schedule.format,
        locationOrLink:
          schedule.format === 'online' ? 'Integrated Session Workspace' : 'Central Library Room',
        description: req.description,
        notes: schedule.notes,
        status: 'accepted',
        createdAt: now,
      };
      setSessions((prev) => [createdSession, ...prev]);
    }

    setHelpRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: 'accepted',
              sessionId,
              helperId: user.id,
              helperName: user.name,
              helperAvatar: user.avatar,
              requestedDate: schedule.date,
              requestedTimeSlot: schedule.timeSlot,
              durationMinutes: schedule.durationMinutes,
              preferredFormat: schedule.format,
              updatedAt: now,
            }
          : r
      )
    );

    if (req.doubtId) {
      setDoubts((prev) =>
        prev.map((d) =>
          d.id === req.doubtId
            ? {
                ...d,
                status: d.status === 'open' ? 'in_progress' : d.status,
                assignedHelperId: user.id,
                assignedHelperName: user.name,
                updatedAt: now,
              }
            : d
        )
      );
    }

    pushNotification({
      userId: req.studentId,
      title: 'Session Scheduled',
      message: `${user.name} accepted "${req.title}" for ${schedule.date} at ${schedule.timeSlot}.`,
      type: 'session_scheduled',
      targetSessionId: sessionId,
      targetRequestId: requestId,
    });

    showToast(`Accepted request & scheduled session for ${schedule.timeSlot}.`, 'success');
    return true;
  };

  const declineHelpRequest: AppContextType['declineHelpRequest'] = async (requestId, reason) => {
    const req = helpRequests.find((r) => r.id === requestId);
    if (!req) return false;

    try {
      const res = await fetch('/api/requests/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestId,
          action: 'decline',
          requesterRole: currentRole,
          currentStatus: req.status,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        showToast(err.error || 'Action denied.', 'warning');
        return false;
      }
    } catch {}

    const now = new Date().toISOString();
    setHelpRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? { ...r, status: 'declined', declineReason: reason || 'Helper unavailable at requested time.', updatedAt: now }
          : r
      )
    );
    if (req.sessionId) {
      setSessions((prev) =>
        prev.map((s) => (s.id === req.sessionId ? { ...s, status: 'declined' } : s))
      );
    }

    pushNotification({
      userId: req.studentId,
      title: 'Request Declined',
      message: `${user.name} declined "${req.title}". You can choose another available helper.`,
      type: 'request_declined',
      targetRequestId: requestId,
    });

    showToast('Help request declined.', 'info');
    return true;
  };

  const cancelHelpRequest: AppContextType['cancelHelpRequest'] = async (requestId) => {
    const req = helpRequests.find((r) => r.id === requestId);
    if (!req) return false;

    try {
      const res = await fetch('/api/requests/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestId,
          action: 'cancel',
          requesterRole: currentRole,
          currentStatus: req.status,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        showToast(err.error || 'Cannot cancel request.', 'warning');
        return false;
      }
    } catch {}

    const now = new Date().toISOString();
    setHelpRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'cancelled', updatedAt: now } : r))
    );
    if (req.sessionId) {
      setSessions((prev) =>
        prev.map((s) => (s.id === req.sessionId ? { ...s, status: 'cancelled' } : s))
      );
    }

    if (req.helperId) {
      pushNotification({
        userId: req.helperId,
        title: 'Session Cancelled',
        message: `${user.name} cancelled the request for "${req.title}".`,
        type: 'session_cancelled',
        targetRequestId: requestId,
      });
    }

    showToast('Request cancelled.', 'info');
    return true;
  };

  const updateSessionStatus: AppContextType['updateSessionStatus'] = async (sessionId, status) => {
    const target = sessions.find((s) => s.id === sessionId);
    if (!target) return false;

    try {
      const res = await fetch('/api/sessions/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          status,
          currentStatus: target.status,
          requesterRole: currentRole,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        showToast(err.error || 'Session update rejected.', 'warning');
        return false;
      }
    } catch {}

    const now = new Date().toISOString();
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              status,
              completedAt: status === 'completed' ? now : s.completedAt,
            }
          : s
      )
    );

    if (target.requestId) {
      const mappedReqStatus =
        status === 'accepted'
          ? 'accepted'
          : status === 'declined'
          ? 'declined'
          : status === 'cancelled'
          ? 'cancelled'
          : status === 'completed'
          ? 'resolved'
          : 'in_progress';
      setHelpRequests((prev) =>
        prev.map((r) =>
          r.id === target.requestId ? { ...r, status: mappedReqStatus, updatedAt: now } : r
        )
      );
    }

    if (status === 'cancelled' || status === 'completed') {
      // Restore helper availability if they were busy
      setHelpers((prev) =>
        prev.map((h) =>
          h.id === target.helperId && h.availabilityStatus === 'busy'
            ? {
                ...h,
                availabilityStatus: 'available',
                availabilityText: getAvailabilityText('available'),
                completedSessions: status === 'completed' ? h.completedSessions + 1 : h.completedSessions,
              }
            : h
        )
      );
    }

    const recipientId = currentRole === 'helper' ? target.studentId : target.helperId;
    pushNotification({
      userId: recipientId,
      title:
        status === 'accepted'
          ? 'Session Accepted'
          : status === 'cancelled'
          ? 'Session Cancelled'
          : status === 'completed'
          ? 'Session Completed'
          : `Session ${status}`,
      message: `${user.name} updated the session on ${target.topic} to ${status}.`,
      type:
        status === 'accepted'
          ? 'request_accepted'
          : status === 'cancelled'
          ? 'session_cancelled'
          : 'session_completed',
      targetSessionId: sessionId,
    });

    showToast(`Session marked as ${status}.`, status === 'accepted' || status === 'completed' ? 'success' : 'info');
    return true;
  };

  const updateSessionWorkspace: AppContextType['updateSessionWorkspace'] = (sessionId, updates) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, ...updates } : s))
    );
  };

  const addSessionChatMessage: AppContextType['addSessionChatMessage'] = (sessionId, msg) => {
    const entry: SessionChatMessage = {
      ...msg,
      id: `sc_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setSessionChats((prev) => ({
      ...prev,
      [sessionId]: [...(prev[sessionId] || []), entry],
    }));
  };

  const completeSession: AppContextType['completeSession'] = (sessionId, payload) => {
    const target = sessions.find((s) => s.id === sessionId);
    if (!target) return;

    const now = new Date().toISOString();
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              status: 'completed',
              completedAt: now,
              notes: payload.notes ?? s.notes,
              sharedCode: payload.sharedCode ?? s.sharedCode,
              feedbackRating: payload.feedbackRating ?? s.feedbackRating,
              feedbackComment: payload.feedbackComment ?? s.feedbackComment,
            }
          : s
      )
    );

    if (target.requestId) {
      setHelpRequests((prev) =>
        prev.map((r) => (r.id === target.requestId ? { ...r, status: 'resolved', updatedAt: now } : r))
      );
    }

    if (target.doubtId) {
      setDoubts((prev) =>
        prev.map((d) => (d.id === target.doubtId ? { ...d, status: 'resolved', updatedAt: now } : d))
      );
    }

    setHelpers((prev) =>
      prev.map((h) =>
        h.id === target.helperId
          ? {
              ...h,
              availabilityStatus: 'available',
              availabilityText: getAvailabilityText('available'),
              completedSessions: h.completedSessions + 1,
            }
          : h
      )
    );
    if (target.helperId === user.id) {
      setUser((prev) => ({ ...prev, availabilityStatus: 'available' }));
    }

    pushNotification({
      userId: currentRole === 'helper' ? target.studentId : target.helperId,
      title: 'Session Completed',
      message: `Your session on "${target.topic}" has been completed.`,
      type: 'session_completed',
      targetSessionId: sessionId,
    });

    showToast('Session completed and summary saved!', 'success');
  };

  const updateMyAvailability: AppContextType['updateMyAvailability'] = async (updates) => {
    try {
      const res = await fetch('/api/helper/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          helperId: user.id,
          availabilityStatus: updates.availabilityStatus,
          requesterRole: currentRole,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        showToast(err.error || 'Only helpers can update availability.', 'warning');
        return false;
      }
    } catch {}

    setUser((prev) => ({
      ...prev,
      availabilityStatus: updates.availabilityStatus,
      preferredFormat: updates.preferredFormat ?? prev.preferredFormat,
      expertise: updates.expertise ?? prev.expertise,
      availableSlots: updates.availableSlots ?? prev.availableSlots,
      weeklySchedule: updates.weeklySchedule ?? prev.weeklySchedule,
    }));

    setHelpers((prev) =>
      prev.map((h) =>
        h.id === user.id || h.isCurrentUser
          ? {
              ...h,
              availabilityStatus: updates.availabilityStatus,
              availabilityText: getAvailabilityText(updates.availabilityStatus),
              preferredFormat: updates.preferredFormat ?? h.preferredFormat,
              topics: updates.expertise ?? h.topics,
              availableSlots: updates.availableSlots ?? h.availableSlots,
            }
          : h
      )
    );

    showToast('Availability & schedule updated in Find Mentors.', 'success');
    return true;
  };

  const addTeachingResource: AppContextType['addTeachingResource'] = (resource) => {
    const now = new Date().toISOString();
    const created: TeachingResource = {
      ...resource,
      id: `tr_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      mentorId: user.id,
      mentorName: user.name,
      createdAt: now,
      updatedAt: now,
    };
    setTeachingResources((prev) => [created, ...prev]);
    showToast('Resource added to Teaching Hub.', 'success');
  };

  const updateTeachingResource: AppContextType['updateTeachingResource'] = (id, updates) => {
    setTeachingResources((prev) =>
      prev.map((res) =>
        res.id === id ? { ...res, ...updates, updatedAt: new Date().toISOString() } : res
      )
    );
    showToast('Teaching Hub resource updated.', 'success');
  };

  const deleteTeachingResource: AppContextType['deleteTeachingResource'] = (id) => {
    setTeachingResources((prev) => prev.filter((res) => res.id !== id));
    showToast('Resource removed from Teaching Hub.', 'info');
  };

  const updateSettings: AppContextType['updateSettings'] = (updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
    showToast('Settings saved.', 'success');
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read.', 'info');
  };

  const resetDemoData = () => {
    // Preserve the user's real profile, settings and AI conversations; restore ONLY sample demonstration records
    setHelpers(
      INITIAL_HELPERS.map((h) =>
        h.isCurrentUser
          ? {
              ...h,
              name: user.name,
              avatar: user.avatar,
              department: user.department,
              year: user.year,
              bio: user.bio,
              subjects: user.subjectsOfInterest,
              topics: user.expertise,
              preferredFormat: user.preferredFormat,
              availabilityStatus: user.availabilityStatus,
              availabilityText: getAvailabilityText(user.availabilityStatus),
              availableSlots: user.availableSlots,
            }
          : h
      )
    );
    setDoubts(
      INITIAL_DOUBTS.map((d) =>
        d.authorId === INITIAL_USER_PROFILE.id ? { ...d, authorName: user.name } : d
      )
    );
    setHelpRequests(
      INITIAL_HELP_REQUESTS.map((r) => ({
        ...r,
        studentName: r.studentId === user.id ? user.name : r.studentName,
        studentAvatar: r.studentId === user.id ? user.avatar : r.studentAvatar,
        helperName: r.helperId === user.id ? user.name : r.helperName,
        helperAvatar: r.helperId === user.id ? user.avatar : r.helperAvatar,
      }))
    );
    setSessions(
      INITIAL_SESSIONS.map((s) => ({
        ...s,
        studentName: s.studentId === user.id ? user.name : s.studentName,
        studentAvatar: s.studentId === user.id ? user.avatar : s.studentAvatar,
        helperName: s.helperId === user.id ? user.name : s.helperName,
        helperAvatar: s.helperId === user.id ? user.avatar : s.helperAvatar,
      }))
    );
    setSessionChats(INITIAL_SESSION_CHATS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setTeachingResources(
      INITIAL_TEACHING_RESOURCES.map((tr) =>
        tr.mentorId === INITIAL_USER_PROFILE.id ? { ...tr, mentorName: user.name } : tr
      )
    );
    setSelectedDoubtId('doubt_bst_deletion');
    setSelectedHelperId(null);
    setSelectedSessionId('sess_1');
    setLastCreatedDoubtId('doubt_bst_deletion');
    showToast('Sample demonstration data restored. Your profile & settings were preserved.', 'success');
  };

  const unreadNotificationCount = notifications.filter(
    (n) => !n.read && n.userId === user.id
  ).length;

  return (
    <AppContext.Provider
      value={{
        currentView,
        currentRole,
        setCurrentView,
        setRole,
        conductSession,
        roleModalOpen,
        setRoleModalOpen,
        aiFullPage,
        setAiFullPage,
        openAiInNewPage,
        globalSearchQuery,
        setGlobalSearchQuery,
        theme,
        toggleTheme,
        selectedDoubtId,
        selectedHelperId,
        selectedSessionId,
        lastCreatedDoubtId,
        setSelectedDoubtId,
        setSelectedHelperId,
        setSelectedSessionId,
        user,
        updateUserProfile,
        helpers,
        doubts,
        helpRequests,
        sessions,
        sessionChats,
        notifications,
        unreadNotificationCount,
        addDoubt,
        addResponseToDoubt,
        addFollowUp,
        toggleHelpfulVote,
        updateDoubtStatus,
        createHelpRequest,
        acceptHelpRequest,
        declineHelpRequest,
        cancelHelpRequest,
        updateSessionStatus,
        updateSessionWorkspace,
        addSessionChatMessage,
        completeSession,
        updateMyAvailability,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        teachingResources,
        addTeachingResource,
        updateTeachingResource,
        deleteTeachingResource,
        settings,
        updateSettings,
        resetDemoData,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
