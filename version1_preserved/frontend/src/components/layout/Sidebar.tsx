import React from 'react';
import { useApp, ViewType } from '../../context/AppContext';
import {
  LayoutDashboard,
  Search,
  HelpCircle,
  MessageSquare,
  BookmarkCheck,
  Calendar,
  UserCheck,
  GraduationCap,
  FileText,
  X,
  Sparkles,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { currentView, setCurrentView, currentRole, toggleRole, doubts, sessions, user } = useApp();

  // Synchronized badge counts based on current perspective
  const studentOpenDoubts = doubts.filter(
    (d) => d.authorId === 'usr_student_aarav' && (d.status === 'open' || d.status === 'in_progress')
  ).length;

  const relevantSessionsCount = sessions.filter((s) => {
    if (currentRole === 'helper') {
      return s.helperId === 'helper_rohan_mehta' && (s.status === 'pending' || s.status === 'accepted');
    }
    return s.studentId === 'usr_student_aarav' && (s.status === 'pending' || s.status === 'accepted');
  }).length;

  const navItems = [
    {
      id: (currentRole === 'helper' ? 'helper-dashboard' : 'dashboard') as ViewType,
      label: currentRole === 'helper' ? 'Helper Dashboard' : 'Dashboard',
      icon: currentRole === 'helper' ? UserCheck : LayoutDashboard,
      badge: currentRole === 'helper' ? relevantSessionsCount : undefined,
    },
    {
      id: 'find-helpers' as ViewType,
      label: 'Find Helpers',
      icon: Search,
    },
    {
      id: 'ask-doubt' as ViewType,
      label: 'Ask a Doubt',
      icon: HelpCircle,
    },
    {
      id: 'doubt-board' as ViewType,
      label: 'Doubt Board',
      icon: MessageSquare,
    },
    {
      id: 'my-doubts' as ViewType,
      label: 'My Doubts',
      icon: BookmarkCheck,
      badge: studentOpenDoubts > 0 ? studentOpenDoubts : undefined,
    },
    {
      id: 'sessions' as ViewType,
      label: 'Sessions',
      icon: Calendar,
      badge: relevantSessionsCount > 0 ? relevantSessionsCount : undefined,
    },
    ...(currentRole === 'student'
      ? [
          {
            id: 'helper-dashboard' as ViewType,
            label: 'Helper Dashboard',
            icon: UserCheck,
          },
        ]
      : [
          {
            id: 'dashboard' as ViewType,
            label: 'Student View',
            icon: LayoutDashboard,
          },
        ]),
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 ease-in-out dark:border-slate-800 dark:bg-[#0B0F19] lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="flex h-16 items-center justify-between px-5 border-b border-slate-100 dark:border-slate-800/80">
          <div
            onClick={() => {
              setCurrentView(currentRole === 'helper' ? 'helper-dashboard' : 'dashboard');
              onClose();
            }}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-md shadow-brand-500/20 group-hover:scale-105 group-hover:animate-wiggle transition-transform">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                  DoubtConnect
                </span>
              </div>
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 block leading-none">
                Peer Academic Support
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
            Navigation ({currentRole === 'student' ? 'Student' : 'Helper'} Mode)
          </div>

          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id + item.label}
                onClick={() => {
                  setCurrentView(item.id);
                  onClose();
                }}
                style={{ animationDelay: `${idx * 45}ms` }}
                className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all animate-slideInLeft ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm shadow-brand-500/25'
                    : 'text-slate-700 hover:bg-slate-100 hover:translate-x-1 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-200'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-4 px-3 pb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
            Project Context
          </div>

          <button
            onClick={() => {
              setCurrentView('mvp-doc');
              onClose();
            }}
            className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all ${
              currentView === 'mvp-doc'
                ? 'bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-white'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
            }`}
          >
            <FileText className="h-4 w-4 text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-200" />
            <span>INT335 MVP Brief</span>
          </button>
        </div>

        {/* Bottom Role Switcher & Mode Bar */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900/40">
          <div className="flex items-center justify-between rounded-xl border border-slate-300/80 bg-white p-2.5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-lg text-xs font-extrabold ${
                  currentRole === 'student'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                }`}
              >
                {currentRole === 'student' ? 'S' : 'H'}
              </div>
              <div className="text-left">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-200 block leading-tight">
                  {currentRole === 'student' ? 'Student Mode' : 'Helper Mode'}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  {currentRole === 'student' ? 'Aarav Patel' : 'Rohan Mehta'}
                </span>
              </div>
            </div>

            {/* Slider Toggle */}
            <button
              onClick={toggleRole}
              title={`Switch to ${currentRole === 'student' ? 'Helper' : 'Student'} mode`}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                currentRole === 'helper' ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                  currentRole === 'helper' ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
