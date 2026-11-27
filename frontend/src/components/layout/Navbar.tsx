import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  Settings,
  Repeat,
  GraduationCap,
  CheckCheck,
  Clock,
  CalendarCheck,
  Star,
  MessageSquare,
  XCircle,
  Sun,
  Moon,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SettingsModal } from '../common/SettingsModal';

export const Navbar: React.FC = () => {
  const {
    currentRole,
    setRoleModalOpen,
    globalSearchQuery,
    setGlobalSearchQuery,
    setCurrentView,
    theme,
    toggleTheme,
    resetDemoData,
    user,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const isHelper = currentRole === 'helper';

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const userNotifications = notifications.filter((n) => n.userId === user.id);

  const handleNotificationClick = (notif: typeof userNotifications[0]) => {
    markNotificationAsRead(notif.id);
    setNotifOpen(false);
    if (notif.targetSessionId) {
      setCurrentView('sessions', { sessionId: notif.targetSessionId });
    } else if (notif.targetDoubtId) {
      setCurrentView('doubt-detail', { doubtId: notif.targetDoubtId });
    } else if (notif.targetRequestId) {
      setCurrentView(isHelper ? 'incoming-requests' : 'my-doubts');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalSearchQuery.trim()) return;
    setCurrentView(isHelper ? 'incoming-requests' : 'find-helpers');
  };

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'session_scheduled':
      case 'session_reminder':
        return <CalendarCheck className="w-4 h-4 text-[#159C82]" />;
      case 'new_feedback':
        return <Star className="w-4 h-4 text-amber-500" />;
      case 'new_message':
        return <MessageSquare className="w-4 h-4 text-[#6554D9]" />;
      case 'request_declined':
        return <XCircle className="w-4 h-4 text-[#D85D62]" />;
      default:
        return <Clock className="w-4 h-4 text-[#6554D9]" />;
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#1E2128]/90 backdrop-blur-md border-b border-[#E2E0D8] dark:border-[#262A33] px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-3">
          {/* Mobile Brand + Search Bar */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setCurrentView(isHelper ? 'helper-dashboard' : 'dashboard')}
              className="lg:hidden flex items-center gap-2 shrink-0"
              aria-label="DoubtConnect Home"
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-white ${
                  isHelper ? 'bg-[#159C82]' : 'bg-[#6554D9]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
              </div>
              <span className="font-bold text-sm text-[#1E2128] dark:text-[#F7F6F2] hidden sm:inline">
                DoubtConnect
              </span>
            </button>

            <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#9EA1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                placeholder={
                  isHelper
                    ? 'Search incoming requests, topics, or students...'
                    : 'Search subjects, mentors, or learning topics...'
                }
                aria-label="Search DoubtConnect"
                className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-[#EFEEE9]/80 dark:bg-[#262A33]/80 border border-[#E2E0D8] dark:border-[#2E323D] text-[#1E2128] dark:text-[#F7F6F2] placeholder-[#9EA1AA] focus:bg-white dark:focus:bg-[#262A33] transition-colors"
              />
            </form>
          </div>

          {/* Right Controls: Reset Demo, Light/Dark toggle, Notifications, Settings, Role Switch */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Reset Demo Button */}
            <button
              type="button"
              onClick={resetDemoData}
              aria-label="Reset Demo Data"
              title="Restore sample demo records (preserves your profile & settings)"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset Demo</span>
            </button>

            {/* Quick Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-[#E2E0D8] dark:border-[#2E323D] bg-white dark:bg-[#262A33] text-[#2E323D] dark:text-[#E5E7EB] hover:bg-[#EFEEE9] dark:hover:bg-[#2E323D] text-xs font-semibold transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden md:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#6554D9]" />
                  <span className="hidden md:inline">Dark</span>
                </>
              )}
            </button>

            {/* Notifications Bell */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifications"
                className="relative p-2 rounded-xl border border-[#E2E0D8] dark:border-[#2E323D] bg-white dark:bg-[#262A33] text-[#2E323D] dark:text-[#E5E7EB] hover:bg-[#EFEEE9] dark:hover:bg-[#2E323D] transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D85D62] text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadNotificationCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden z-50 animate-scale-in">
                  <div className="px-4 py-3 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between bg-[#F7F6F2] dark:bg-[#16181D]/60">
                    <div>
                      <h3 className="text-sm font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                        Notifications
                      </h3>
                      <p className="text-[11px] text-[#737783] dark:text-[#9EA1AA]">
                        {unreadNotificationCount} unread
                      </p>
                    </div>
                    {unreadNotificationCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsAsRead}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#6554D9] dark:text-[#A5B4FC] hover:underline"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-[#EFEEE9] dark:divide-[#262A33]">
                    {userNotifications.length === 0 ? (
                      <p className="p-6 text-center text-xs text-[#737783]">
                        You are all caught up.
                      </p>
                    ) : (
                      userNotifications.slice(0, 10).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => handleNotificationClick(n)}
                          className={`w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-[#F7F6F2] dark:hover:bg-[#262A33]/60 transition-colors ${
                            !n.read ? 'bg-[#6554D9]/[0.04] dark:bg-[#6554D9]/10' : ''
                          }`}
                        >
                          <div className="mt-0.5 shrink-0">{getNotifIcon(n.type)}</div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-semibold text-[#1E2128] dark:text-[#F7F6F2] truncate">
                                {n.title}
                              </p>
                              {!n.read && (
                                <span className="w-2 h-2 rounded-full bg-[#6554D9] shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-[#575B66] dark:text-[#9EA1AA] mt-0.5 line-clamp-2">
                              {n.message}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Centralized Settings Trigger (ONLY Settings entry point) */}
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Open Settings"
              title="Settings (Theme, Notifications, Account & Accessibility)"
              className="p-2 rounded-xl border border-[#E2E0D8] dark:border-[#2E323D] bg-white dark:bg-[#262A33] text-[#2E323D] dark:text-[#E5E7EB] hover:bg-[#EFEEE9] dark:hover:bg-[#2E323D] transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Single Role-Switch Control */}
            <button
              type="button"
              onClick={() => setRoleModalOpen(true)}
              aria-label="Switch active mode"
              className={`inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                isHelper
                  ? 'border-[#159C82]/35 bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399] hover:bg-[#159C82]/20'
                  : 'border-[#6554D9]/35 bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC] hover:bg-[#6554D9]/20'
              }`}
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-6 h-6 rounded-full object-cover"
              />
              <span className="hidden sm:inline font-bold">{user.name.split(' ')[0]}</span>
              <span className="px-1.5 py-0.5 rounded-md bg-white/80 dark:bg-[#1E2128]/70 text-[10px] font-bold">
                {isHelper ? 'Helper Mode' : 'Student Mode'}
              </span>
              <Repeat className="w-3.5 h-3.5 opacity-80" />
            </button>
          </div>
        </div>
      </header>

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
