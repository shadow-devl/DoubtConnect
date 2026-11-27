import React from 'react';
import {
  CheckCircle2,
  Info,
  AlertTriangle,
  X,
  Home,
  HelpCircle,
  Users,
  Bot,
  CalendarCheck,
  LayoutDashboard,
  Inbox,
  Radio,
  FolderKanban,
  User,
} from 'lucide-react';
import { useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { DashboardView } from './app/dashboard/DashboardView';
import { FindHelpersView } from './app/find-helpers/FindHelpersView';
import { AskDoubtView } from './app/ask-doubt/AskDoubtView';
import { MatchingSuggestionsView } from './app/matching-suggestions/MatchingSuggestionsView';
import { DoubtBoardView } from './app/doubt-board/DoubtBoardView';
import { MyDoubtsView } from './app/my-doubts/MyDoubtsView';
import { SessionsView } from './app/sessions/SessionsView';
import { ConductSessionView } from './app/sessions/ConductSessionView';
import { HelperDashboardView } from './app/helper-dashboard/HelperDashboardView';
import { IncomingRequestsView } from './app/helper-dashboard/IncomingRequestsView';
import { AvailabilityView } from './app/helpers/AvailabilityView';
import { TeachingHubView } from './app/teaching-hub/TeachingHubView';
import { DoubtDetailView } from './app/doubt-board/DoubtDetailView';
import { ProfileView } from './app/profile/ProfileView';
import { AIHelperView } from './app/ai-helper/AIHelperView';
import { RoleSelectModal } from './components/common/RoleSelectModal';

export const AppContent: React.FC = () => {
  const { currentView, setCurrentView, currentRole, toasts, removeToast, conductSession, aiFullPage } = useApp();
  const isHelper = currentRole === 'helper';

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'find-helpers':
        return <FindHelpersView />;
      case 'ask-doubt':
        return <AskDoubtView />;
      case 'matching-suggestions':
        return <MatchingSuggestionsView />;
      case 'doubt-board':
        return <DoubtBoardView />;
      case 'my-doubts':
        return <MyDoubtsView />;
      case 'sessions':
        return <SessionsView />;
      case 'conduct-session':
        return <ConductSessionView />;
      case 'helper-dashboard':
        return <HelperDashboardView />;
      case 'incoming-requests':
        return <IncomingRequestsView />;
      case 'availability':
        return <AvailabilityView />;
      case 'teaching-hub':
        return <TeachingHubView />;
      case 'doubt-detail':
        return <DoubtDetailView />;
      case 'profile':
        return <ProfileView />;
      case 'ai-helper':
        return <AIHelperView />;
      default:
        return isHelper ? <HelperDashboardView /> : <DashboardView />;
    }
  };

  const isStandaloneFullPageAi = currentView === 'ai-helper' && aiFullPage;

  return (
    <div className="min-h-screen flex bg-[#F7F6F2] dark:bg-[#16181D] text-[#1E2128] dark:text-[#F7F6F2] transition-colors">
      {!isStandaloneFullPageAi && <Sidebar />}

      <div className="flex-1 flex flex-col min-w-0">
        {!isStandaloneFullPageAi && <Navbar />}
        <main
          className={
            isStandaloneFullPageAi
              ? 'flex-1 w-full px-3 sm:px-6 py-4'
              : 'flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10 max-w-7xl w-full mx-auto'
          }
        >
          {renderView()}
        </main>
      </div>

      {/* Mobile Bottom Navigation — Role-Distinct */}
      {!isStandaloneFullPageAi && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#1E2128]/95 backdrop-blur-md border-t border-[#E2E0D8] dark:border-[#262A33] px-2 py-1.5 flex items-center justify-around"
        >
        {isHelper ? (
          <>
            <button
              type="button"
              onClick={() => setCurrentView('helper-dashboard')}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'helper-dashboard' ? 'text-[#159C82]' : 'text-[#737783]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('incoming-requests')}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'incoming-requests' ? 'text-[#159C82]' : 'text-[#737783]'
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Requests</span>
            </button>
            <button
              type="button"
              onClick={() => conductSession()}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'conduct-session' ? 'text-[#159C82]' : 'text-[#737783]'
              }`}
            >
              <Radio className="w-4 h-4" />
              <span>Conduct</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('teaching-hub')}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'teaching-hub' ? 'text-[#159C82]' : 'text-[#737783]'
              }`}
            >
              <FolderKanban className="w-4 h-4" />
              <span>Teach Hub</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('profile')}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'profile' ? 'text-[#159C82]' : 'text-[#737783]'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setCurrentView('dashboard')}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'dashboard' ? 'text-[#6554D9]' : 'text-[#737783]'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('ask-doubt')}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'ask-doubt' ? 'text-[#6554D9]' : 'text-[#737783]'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Ask Doubt</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('find-helpers')}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'find-helpers' ? 'text-[#6554D9]' : 'text-[#737783]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Mentors</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('ai-helper')}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'ai-helper' ? 'text-[#6554D9]' : 'text-[#737783]'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>AI Study</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('sessions')}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                currentView === 'sessions' ? 'text-[#6554D9]' : 'text-[#737783]'
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Sessions</span>
            </button>
          </>
        )}
        </nav>
      )}

      {/* Toasts */}
      <div className="fixed bottom-20 lg:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-[#1E2128] border border-[#E2E0D8] dark:border-[#2E323D] shadow-lg animate-fade-in"
          >
            {t.type === 'success' && <CheckCircle2 className="w-4 h-4 text-[#159C82] shrink-0" />}
            {t.type === 'info' && <Info className="w-4 h-4 text-[#6554D9] shrink-0" />}
            {t.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />}
            <p className="text-xs font-medium text-[#262A33] dark:text-[#EFEEE9] flex-1">
              {t.message}
            </p>
            <button
              type="button"
              onClick={() => removeToast(t.id)}
              className="text-[#9EA1AA] hover:text-[#575B66]"
              aria-label="Dismiss toast"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      <RoleSelectModal />
    </div>
  );
};

export default AppContent;
