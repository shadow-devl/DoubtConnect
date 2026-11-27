import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  Sun,
  Moon,
  RotateCcw,
  CheckCheck,
  Calendar,
  MessageSquare,
  HelpCircle,
  Menu,
  Sparkles,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

interface NavbarProps {
  onToggleSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const {
    currentRole,
    toggleRole,
    theme,
    toggleTheme,
    user,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    resetDemoData,
    setCurrentView,
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'response':
        return <MessageSquare className="w-4 h-4 text-brand-600 dark:text-brand-400" />;
      case 'booking_accepted':
      case 'booking_request':
        return <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur dark:border-slate-800 dark:bg-[#0F172A]/95 lg:px-6 animate-fadeInDown">
      {/* Left: Mobile hamburger & Clear Demonstration Notice */}
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div className="hidden sm:flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:bg-brand-950/60 dark:text-brand-300 border border-indigo-200 dark:border-brand-800">
            <Sparkles className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
            INT335 Prototype (P23)
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500">•</span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/60 px-2 py-0.5 rounded-md">
            <ShieldCheck className="w-3 h-3 text-slate-500" />
            Demonstration Mode (Sample Academic Data)
          </span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Reset Demo Data Button */}
        <button
          onClick={resetDemoData}
          title="Reset Demo Data to Initial Baseline"
          className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
          <span className="hidden md:inline">Reset Demo</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-700" />
          )}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications((prev) => !prev)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition-all hover:bg-slate-100 hover:scale-105 active:scale-95 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white shadow animate-heartbeat">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">Notifications</span>
                  {unreadNotificationCount > 0 && (
                    <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-800 dark:bg-brand-950 dark:text-brand-300">
                      {unreadNotificationCount} new
                    </span>
                  )}
                </div>
                {unreadNotificationCount > 0 && (
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2">
                {notifications.length === 0 ? (
                  <p className="py-6 text-center text-xs text-slate-500">No notifications yet</p>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        markNotificationAsRead(notif.id);
                        if (notif.targetDoubtId) {
                          setCurrentView('doubt-detail', { doubtId: notif.targetDoubtId });
                          setShowNotifications(false);
                        } else if (notif.targetSessionId) {
                          setCurrentView('sessions');
                          setShowNotifications(false);
                        }
                      }}
                      className={`cursor-pointer rounded-lg p-2.5 transition-all hover:scale-[1.01] ${
                        notif.read
                          ? 'bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          : 'bg-indigo-50/80 dark:bg-brand-950/40 border border-indigo-100 dark:border-brand-900/50 hover-lift'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="mt-0.5 flex-shrink-0">{getNotifIcon(notif.type)}</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-200">
                            {notif.title}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-0.5">
                            {notif.message}
                          </p>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                            Simulated update • Just now
                          </span>
                        </div>
                        {!notif.read && (
                          <span className="h-2 w-2 rounded-full bg-brand-500 flex-shrink-0 mt-1 animate-pulse" />
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Identity & Active Mode Indicator */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <img
            src={user.avatar}
            alt={user.name}
            className="h-8 w-8 rounded-full object-cover ring-2 ring-brand-500/30 transition-transform hover:scale-110"
          />
          <div className="hidden sm:block text-left">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-200 leading-tight">
              {user.name}
            </p>
            <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              {currentRole === 'student' ? 'Student Perspective' : 'Peer Explainer Perspective'}
            </p>
          </div>

          {/* Quick Role Toggle Button */}
          <button
            onClick={toggleRole}
            title={`Switch to ${currentRole === 'student' ? 'Helper' : 'Student'} mode`}
            className={`ml-1 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-all shadow-sm ${
              currentRole === 'student'
                ? 'bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-950/80 dark:text-amber-200 border border-amber-300 dark:border-amber-800'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 border border-emerald-500'
            }`}
          >
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                currentRole === 'student' ? 'bg-amber-500' : 'bg-white animate-pulse'
              }`}
            />
            <span>{currentRole === 'student' ? 'Student Mode' : 'Helper Mode'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
