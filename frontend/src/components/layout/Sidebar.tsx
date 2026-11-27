import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  HelpCircle,
  Users,
  Bot,
  FileText,
  CalendarCheck,
  BookOpen,
  User,
  LayoutDashboard,
  Inbox,
  Radio,
  CalendarClock,
  FolderKanban,
  GraduationCap,
  MoreVertical,
  ExternalLink,
} from 'lucide-react';
import { useApp, ViewType } from '../../context/AppContext';

interface NavItem {
  id: ViewType;
  label: string;
  icon: React.FC<{ className?: string }>;
  badge?: number;
}

export const Sidebar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    currentRole,
    user,
    helpRequests,
    sessions,
    conductSession,
    openAiInNewPage,
  } = useApp();

  const [aiMenuOpen, setAiMenuOpen] = useState(false);
  const aiMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (aiMenuRef.current && !aiMenuRef.current.contains(e.target as Node)) {
        setAiMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isHelper = currentRole === 'helper';

  const pendingIncomingCount = helpRequests.filter(
    (r) => r.status === 'pending' && (!r.helperId || r.helperId === user.id)
  ).length;

  const studentOpenCount = helpRequests.filter(
    (r) =>
      r.studentId === user.id &&
      ['pending', 'accepted', 'in_progress'].includes(r.status)
  ).length;

  const upcomingSessionsCount = sessions.filter(
    (s) =>
      (isHelper ? s.helperId === user.id : s.studentId === user.id) &&
      ['accepted', 'in_progress'].includes(s.status)
  ).length;

  const studentNav: NavItem[] = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'ask-doubt', label: 'Ask a Doubt', icon: HelpCircle },
    { id: 'find-helpers', label: 'Find Mentors', icon: Users },
    { id: 'ai-helper', label: 'AI Study Assistant', icon: Bot },
    { id: 'my-doubts', label: 'My Requests', icon: FileText, badge: studentOpenCount || undefined },
    { id: 'sessions', label: 'My Sessions', icon: CalendarCheck, badge: upcomingSessionsCount || undefined },
    { id: 'doubt-board', label: 'Learning Hub', icon: BookOpen },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const helperNav: NavItem[] = [
    { id: 'helper-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'incoming-requests', label: 'Incoming Requests', icon: Inbox, badge: pendingIncomingCount || undefined },
    { id: 'sessions', label: 'My Sessions', icon: CalendarCheck, badge: upcomingSessionsCount || undefined },
    { id: 'conduct-session', label: 'Conduct Session', icon: Radio },
    { id: 'availability', label: 'Manage Availability', icon: CalendarClock },
    { id: 'teaching-hub', label: 'Teaching Hub', icon: FolderKanban },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const navItems = isHelper ? helperNav : studentNav;

  const handleNavClick = (id: ViewType) => {
    if (id === 'conduct-session') {
      conductSession();
      return;
    }
    setCurrentView(id);
  };

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-white dark:bg-[#1E2128] border-r border-[#E2E0D8] dark:border-[#262A33] h-screen sticky top-0 select-none">
      {/* DoubtConnect Brand Wordmark */}
      <div className="px-5 py-5 border-b border-[#E2E0D8] dark:border-[#262A33]">
        <button
          type="button"
          onClick={() => setCurrentView(isHelper ? 'helper-dashboard' : 'dashboard')}
          className="flex items-center gap-3 text-left group w-full"
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-105 ${
              isHelper
                ? 'bg-gradient-to-br from-[#159C82] to-[#10806A] shadow-[#159C82]/25'
                : 'bg-gradient-to-br from-[#6554D9] to-[#4C3BB8] shadow-[#6554D9]/25'
            }`}
          >
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="block text-base font-extrabold tracking-tight text-[#1E2128] dark:text-[#F7F6F2]">
              DoubtConnect
            </span>
            <span className="block text-[10px] font-medium text-[#737783] dark:text-[#9EA1AA] truncate">
              Learn • Get Help • Share
            </span>
          </div>
        </button>

        {/* Active Experience Indicator (non-interactive badge; single switch lives in Navbar) */}
        <div
          className={`mt-4 px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between ${
            isHelper
              ? 'bg-[#159C82]/10 border-[#159C82]/25 text-[#10806A] dark:text-[#34D399]'
              : 'bg-[#6554D9]/10 border-[#6554D9]/25 text-[#6554D9] dark:text-[#A5B4FC]'
          }`}
        >
          <span>{isHelper ? 'Helper Mode' : 'Student Mode'}</span>
          <span className="text-[10px] uppercase tracking-wider opacity-80">
            {isHelper ? 'Peer Mentor' : 'Learner'}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Primary navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            currentView === item.id ||
            (item.id === 'doubt-board' && currentView === 'doubt-detail') ||
            (item.id === 'find-helpers' && currentView === 'matching-suggestions');

          const isAiItem = item.id === 'ai-helper';

          if (isAiItem) {
            return (
              <div key={item.id} className="relative" ref={aiMenuRef}>
                <div
                  className={`w-full flex items-center justify-between rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#6554D9] text-white shadow-sm shadow-[#6554D9]/25'
                      : 'text-[#2E323D] dark:text-[#D1D5DB] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="flex-1 flex items-center gap-3 px-3.5 py-2.5 text-left min-w-0"
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAiMenuOpen((prev) => !prev);
                    }}
                    aria-label="AI Study Assistant options"
                    title="Open AI in new page"
                    className={`mr-1.5 p-1.5 rounded-lg transition-colors ${
                      isActive
                        ? 'text-white/90 hover:bg-white/20'
                        : 'text-[#737783] dark:text-[#9EA1AA] hover:bg-[#E2E0D8] dark:hover:bg-[#2E323D]'
                    }`}
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                {aiMenuOpen && (
                  <div className="absolute right-2 left-2 mt-1 bg-white dark:bg-[#1E2128] rounded-xl border border-[#E2E0D8] dark:border-[#2E323D] shadow-xl py-1.5 z-40">
                    <button
                      type="button"
                      onClick={() => {
                        setAiMenuOpen(false);
                        openAiInNewPage();
                      }}
                      className="w-full px-3 py-2 text-left text-xs font-semibold text-[#20232B] dark:text-[#F2F3F5] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33] flex items-center gap-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#6554D9] dark:text-[#A5B4FC]" />
                      <span>Open in New Page</span>
                    </button>
                  </div>
                )}
              </div>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? isHelper
                    ? 'bg-[#159C82] text-white shadow-sm shadow-[#159C82]/25'
                    : 'bg-[#6554D9] text-white shadow-sm shadow-[#6554D9]/25'
                  : 'text-[#2E323D] dark:text-[#D1D5DB] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge && (
                <span
                  className={`ml-2 px-2 py-0.5 text-[11px] font-bold rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : isHelper
                      ? 'bg-[#159C82]/15 text-[#10806A] dark:text-[#34D399]'
                      : 'bg-[#6554D9]/15 text-[#6554D9] dark:text-[#A5B4FC]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logged-in Identity Footer */}
      <div className="p-4 border-t border-[#E2E0D8] dark:border-[#262A33] bg-[#F7F6F2]/70 dark:bg-[#16181D]/40">
        <div className="flex items-center gap-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-9 h-9 rounded-full object-cover ring-2 ring-[#E2E0D8] dark:ring-[#2E323D]"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#1E2128] dark:text-[#F7F6F2] truncate">
              {user.name}
            </p>
            <p className="text-[11px] text-[#737783] dark:text-[#9EA1AA] truncate">
              {user.department} • {user.year}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
