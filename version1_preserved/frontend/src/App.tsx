import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardView } from './app/dashboard/DashboardView';
import { FindHelpersView } from './app/find-helpers/FindHelpersView';
import { AskDoubtView } from './app/ask-doubt/AskDoubtView';
import { MatchingSuggestionsView } from './app/matching-suggestions/MatchingSuggestionsView';
import { DoubtDetailView } from './app/doubt-board/DoubtDetailView';
import { HelperDashboardView } from './app/helper-dashboard/HelperDashboardView';
import { SessionsView } from './app/sessions/SessionsView';
import { MyDoubtsView } from './app/my-doubts/MyDoubtsView';
import { DoubtBoardView } from './app/doubt-board/DoubtBoardView';
import { MvpExplanationView } from './app/docs/MvpExplanationView';
import {
  LayoutDashboard,
  Search,
  HelpCircle,
  MessageSquare,
  BookmarkCheck,
  Calendar,
  X,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react';

export const AppContent: React.FC = () => {
  const { currentView, setCurrentView, currentRole, toasts, removeToast } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderActiveView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'find-helpers':
        return <FindHelpersView />;
      case 'ask-doubt':
        return <AskDoubtView />;
      case 'matching-suggestions':
        return <MatchingSuggestionsView />;
      case 'doubt-detail':
        return <DoubtDetailView />;
      case 'helper-dashboard':
        return <HelperDashboardView />;
      case 'sessions':
        return <SessionsView />;
      case 'my-doubts':
        return <MyDoubtsView />;
      case 'doubt-board':
        return <DoubtBoardView />;
      case 'mvp-doc':
        return <MvpExplanationView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 font-sans">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Sticky Top Navbar */}
        <Navbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8 pb-24 lg:pb-8">
          <div key={currentView} className="animate-fadeIn">
            {renderActiveView()}
          </div>
        </main>

        {/* Mobile Bottom Navigation Bar (convenient for phone testing) */}
        <nav className="fixed bottom-0 left-0 right-0 z-30 flex h-16 items-center justify-around border-t border-slate-200 bg-white/95 px-2 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 lg:hidden animate-slideUp">
          <button
            onClick={() => setCurrentView(currentRole === 'helper' ? 'helper-dashboard' : 'dashboard')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium transition-transform active:scale-90 ${
              currentView === 'dashboard' || currentView === 'helper-dashboard'
                ? 'text-brand-600 dark:text-brand-400 font-bold'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Home</span>
          </button>

          <button
            onClick={() => setCurrentView('find-helpers')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
              currentView === 'find-helpers'
                ? 'text-brand-600 dark:text-brand-400 font-bold'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Helpers</span>
          </button>

          <button
            onClick={() => setCurrentView('ask-doubt')}
            className="flex -mt-4 h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/30 active:scale-95 transition-transform hover:scale-105 hover:animate-none animate-glow-brand"
          >
            <HelpCircle className="w-6 h-6" />
          </button>

          <button
            onClick={() => setCurrentView('doubt-board')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
              currentView === 'doubt-board' || currentView === 'doubt-detail'
                ? 'text-brand-600 dark:text-brand-400 font-bold'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Board</span>
          </button>

          <button
            onClick={() => setCurrentView('sessions')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
              currentView === 'sessions'
                ? 'text-brand-600 dark:text-brand-400 font-bold'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Sessions</span>
          </button>
        </nav>
      </div>

      {/* Floating Toast Feedback Notifications */}
      <div className="fixed bottom-20 lg:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 rounded-xl p-3.5 shadow-xl text-xs font-medium text-white transition-all transform animate-slideUp ${
              toast.type === 'success'
                ? 'bg-emerald-600 dark:bg-emerald-700'
                : toast.type === 'warning'
                ? 'bg-amber-600 dark:bg-amber-700'
                : 'bg-indigo-600 dark:bg-indigo-700'
            }`}
          >
            <div className="flex items-center gap-2">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              ) : toast.type === 'warning' ? (
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
              ) : (
                <Info className="w-4 h-4 flex-shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-white/80 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
