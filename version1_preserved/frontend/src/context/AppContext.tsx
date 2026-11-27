import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Helper,
  Doubt,
  Session,
  NotificationItem,
  Role,
  UserProfile,
  DoubtStatus,
  BookingStatus,
  AvailabilityStatus,
} from '@shared/types';
import {
  INITIAL_HELPERS,
  INITIAL_DOUBTS,
  INITIAL_SESSIONS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';
import {
  INITIAL_STUDENT_USER,
  INITIAL_HELPER_USER,
} from '@shared/constants';

export type ViewType =
  | 'dashboard'
  | 'find-helpers'
  | 'ask-doubt'
  | 'matching-suggestions'
  | 'doubt-board'
  | 'my-doubts'
  | 'sessions'
  | 'helper-dashboard'
  | 'doubt-detail'
  | 'settings'
  | 'mvp-doc';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface AppContextType {
  // Navigation & Role
  currentView: ViewType;
  currentRole: Role;
  setCurrentView: (view: ViewType, payload?: { doubtId?: string; helperId?: string }) => void;
  setRole: (role: Role) => void;
  toggleRole: () => void;
  
  // Theme
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // Selected Entities
  selectedDoubtId: string | null;
  selectedHelperId: string | null;
  lastCreatedDoubtId: string | null;
  setSelectedDoubtId: (id: string | null) => void;
  setSelectedHelperId: (id: string | null) => void;

  // Domain Entities
  user: UserProfile;
  helpers: Helper[];
  doubts: Doubt[];
  sessions: Session[];
  notifications: NotificationItem[];
  unreadNotificationCount: number;

  // Actions
  addDoubt: (doubt: Omit<Doubt, 'id' | 'createdAt' | 'updatedAt' | 'responses' | 'status'>) => string;
  addResponseToDoubt: (
    doubtId: string,
    data: { content: string; steps?: string[]; codeSnippet?: string; exampleDiagram?: string }
  ) => void;
  addFollowUp: (doubtId: string, responseId: string, content: string) => void;
  toggleHelpfulVote: (doubtId: string, responseId: string) => void;
  updateDoubtStatus: (doubtId: string, status: DoubtStatus) => void;
  bookSession: (
    sessionData: Omit<Session, 'id' | 'createdAt' | 'status' | 'studentId' | 'studentName' | 'studentAvatar'>
  ) => string;
  updateSessionStatus: (sessionId: string, status: BookingStatus) => void;
  updateHelperAvailability: (helperId: string, status: AvailabilityStatus) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Demo Control
  resetDemoData: () => void;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'doubtconnect_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial from localStorage if available
  const [currentRole, setCurrentRole] = useState<Role>('student');
  const [currentView, setCurrentViewState] = useState<ViewType>('dashboard');
  const [selectedDoubtId, setSelectedDoubtId] = useState<string | null>('doubt_bst_deletion');
  const [selectedHelperId, setSelectedHelperId] = useState<string | null>(null);
  const [lastCreatedDoubtId, setLastCreatedDoubtId] = useState<string | null>('doubt_bst_deletion');

  const [helpers, setHelpers] = useState<Helper[]>(INITIAL_HELPERS);
  const [doubts, setDoubts] = useState<Doubt[]>(INITIAL_DOUBTS);
  const [sessions, setSessions] = useState<Session[]>(INITIAL_SESSIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Initialize or read localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.helpers) setHelpers(parsed.helpers);
        if (parsed.doubts) setDoubts(parsed.doubts);
        if (parsed.sessions) setSessions(parsed.sessions);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.theme) setTheme(parsed.theme);
        if (parsed.currentRole) setCurrentRole(parsed.currentRole);
      }
    } catch (e) {
      console.warn('Failed to parse saved state:', e);
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ helpers, doubts, sessions, notifications, theme, currentRole })
      );
    } catch (e) {
      console.warn('Failed to save state:', e);
    }
  }, [helpers, doubts, sessions, notifications, theme, currentRole]);

  // Sync theme with HTML class
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const user: UserProfile = currentRole === 'student' ? INITIAL_STUDENT_USER : INITIAL_HELPER_USER;

  const setCurrentView = (view: ViewType, payload?: { doubtId?: string; helperId?: string }) => {
    if (payload?.doubtId) setSelectedDoubtId(payload.doubtId);
    if (payload?.helperId) setSelectedHelperId(payload.helperId);
    setCurrentViewState(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleRole = () => {
    const nextRole = currentRole === 'student' ? 'helper' : 'student';
    setCurrentRole(nextRole);
    // Automatically switch to appropriate dashboard
    if (nextRole === 'helper') {
      setCurrentViewState('helper-dashboard');
      showToast('Switched to Peer Helper Mode (Rohan Mehta)', 'info');
    } else {
      setCurrentViewState('dashboard');
      showToast('Switched to Student Mode (Aarav Patel)', 'info');
    }
  };

  const setRole = (role: Role) => {
    setCurrentRole(role);
    if (role === 'helper') {
      setCurrentViewState('helper-dashboard');
    } else {
      setCurrentViewState('dashboard');
    }
  };

  const addDoubt = (doubtData: Omit<Doubt, 'id' | 'createdAt' | 'updatedAt' | 'responses' | 'status'>) => {
    const newId = `doubt_${Date.now()}`;
    const newDoubt: Doubt = {
      ...doubtData,
      id: newId,
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      responses: [],
      tags: [doubtData.subject, doubtData.topic].filter(Boolean),
    };

    setDoubts((prev) => [newDoubt, ...prev]);
    setLastCreatedDoubtId(newId);
    setSelectedDoubtId(newId);

    // Notification for peer explainer community (Rohan Mehta)
    const helperNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      userId: 'helper_rohan_mehta',
      title: 'New Question Posted 🙋',
      message: `${newDoubt.isAnonymous ? 'An anonymous student' : newDoubt.authorName} asked a doubt in ${newDoubt.subject}: "${newDoubt.title}"`,
      type: 'booking_request',
      targetDoubtId: newId,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [helperNotif, ...prev]);

    showToast('Your doubt has been submitted successfully!', 'success');
    return newId;
  };

  const addResponseToDoubt = (
    doubtId: string,
    data: { content: string; steps?: string[]; codeSnippet?: string; exampleDiagram?: string }
  ) => {
    const targetDoubt = doubts.find((d) => d.id === doubtId);
    if (!targetDoubt) return;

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
      createdAt: new Date().toISOString(),
      followUps: [],
    };

    setDoubts((prev) =>
      prev.map((d) => {
        if (d.id === doubtId) {
          return {
            ...d,
            status: d.status === 'open' ? 'in_progress' : d.status,
            assignedHelperId: currentRole === 'helper' ? user.id : d.assignedHelperId,
            assignedHelperName: currentRole === 'helper' ? user.name : d.assignedHelperName,
            updatedAt: new Date().toISOString(),
            responses: [...d.responses, newResponse],
          };
        }
        return d;
      })
    );

    // Notify student
    const notif: NotificationItem = {
      id: `notif_${Date.now()}`,
      userId: targetDoubt.authorId,
      title: 'New Explanation Received! 💡',
      message: `${user.name} shared an explanation for "${targetDoubt.title}"`,
      type: 'response',
      targetDoubtId: doubtId,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [notif, ...prev]);

    showToast('Explanation submitted to the student!', 'success');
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
      prev.map((d) => {
        if (d.id === doubtId) {
          return {
            ...d,
            responses: d.responses.map((r) => {
              if (r.id === responseId) {
                return {
                  ...r,
                  followUps: [...r.followUps, newFollowUp],
                };
              }
              return r;
            }),
          };
        }
        return d;
      })
    );

    showToast('Follow-up message sent.', 'info');
  };

  const toggleHelpfulVote = (doubtId: string, responseId: string) => {
    setDoubts((prev) =>
      prev.map((d) => {
        if (d.id === doubtId) {
          return {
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
          };
        }
        return d;
      })
    );
    showToast('Feedback noted! Thanks for supporting peers.', 'success');
  };

  const updateDoubtStatus = (doubtId: string, status: DoubtStatus) => {
    setDoubts((prev) =>
      prev.map((d) => (d.id === doubtId ? { ...d, status, updatedAt: new Date().toISOString() } : d))
    );
    if (status === 'resolved') {
      showToast('Doubt marked as resolved! Great teamwork.', 'success');
    } else {
      showToast(`Doubt status updated to ${status}.`, 'info');
    }
  };

  const bookSession = (
    sessionData: Omit<Session, 'id' | 'createdAt' | 'status' | 'studentId' | 'studentName' | 'studentAvatar'>
  ) => {
    const newId = `sess_${Date.now()}`;
    const newSession: Session = {
      ...sessionData,
      id: newId,
      studentId: INITIAL_STUDENT_USER.id,
      studentName: INITIAL_STUDENT_USER.name,
      studentAvatar: INITIAL_STUDENT_USER.avatar,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setSessions((prev) => [newSession, ...prev]);

    // Notification for the helper
    const notif: NotificationItem = {
      id: `notif_${Date.now()}`,
      userId: sessionData.helperId,
      title: 'New Session Request 📅',
      message: `${INITIAL_STUDENT_USER.name} requested a 30m ${sessionData.format} session on ${sessionData.date} at ${sessionData.timeSlot}.`,
      type: 'booking_request',
      targetSessionId: newId,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [notif, ...prev]);

    showToast('Session request submitted to helper!', 'success');
    return newId;
  };

  const updateSessionStatus = (sessionId: string, status: BookingStatus) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status } : s))
    );

    const session = sessions.find((s) => s.id === sessionId);
    if (session) {
      const notif: NotificationItem = {
        id: `notif_${Date.now()}`,
        userId: session.studentId,
        title: status === 'accepted' ? 'Session Accepted! ✅' : `Session ${status}`,
        message:
          status === 'accepted'
            ? `${session.helperName} accepted your session for ${session.date} at ${session.timeSlot}.`
            : `${session.helperName} has updated the session to ${status}.`,
        type: 'booking_accepted',
        targetSessionId: sessionId,
        read: false,
        createdAt: new Date().toISOString(),
      };
      setNotifications((prev) => [notif, ...prev]);
    }

    showToast(`Session ${status}.`, status === 'accepted' ? 'success' : 'info');
  };

  const updateHelperAvailability = (helperId: string, status: AvailabilityStatus) => {
    setHelpers((prev) =>
      prev.map((h) =>
        h.id === helperId
          ? {
              ...h,
              availabilityStatus: status,
              availabilityText:
                status === 'available'
                  ? 'Available now'
                  : status === 'available_soon'
                  ? 'Available in 30 mins'
                  : 'Currently unavailable',
            }
          : h
      )
    );
    showToast(`Availability status updated to ${status}.`, 'info');
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHelpers(INITIAL_HELPERS);
    setDoubts(INITIAL_DOUBTS);
    setSessions(INITIAL_SESSIONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setCurrentRole('student');
    setCurrentViewState('dashboard');
    setSelectedDoubtId('doubt_bst_deletion');
    setSelectedHelperId(null);
    setLastCreatedDoubtId('doubt_bst_deletion');
    showToast('Demo data successfully restored to fresh baseline!', 'success');
  };

  const unreadNotificationCount = notifications.filter(
    (n) => !n.read && (currentRole === 'helper' ? n.userId === INITIAL_HELPER_USER.id : n.userId === INITIAL_STUDENT_USER.id)
  ).length;

  return (
    <AppContext.Provider
      value={{
        currentView,
        currentRole,
        setCurrentView,
        setRole,
        toggleRole,
        theme,
        toggleTheme,
        selectedDoubtId,
        selectedHelperId,
        lastCreatedDoubtId,
        setSelectedDoubtId,
        setSelectedHelperId,
        user,
        helpers,
        doubts,
        sessions,
        notifications,
        unreadNotificationCount,
        addDoubt,
        addResponseToDoubt,
        addFollowUp,
        toggleHelpfulVote,
        updateDoubtStatus,
        bookSession,
        updateSessionStatus,
        updateHelperAvailability,
        markNotificationAsRead,
        markAllNotificationsAsRead,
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
