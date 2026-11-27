import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatSessionDate } from '../../utils/date';
import {
  UserCheck,
  Clock,
  Calendar,
  CheckCircle2,
  Star,
  MessageSquare,
  Video,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Shield,
  Info,
} from 'lucide-react';
import { AnswerDoubtModal } from '../../components/doubts/AnswerDoubtModal';
import { Doubt } from '@shared/types';

export const HelperDashboardView: React.FC = () => {
  const {
    user,
    doubts,
    sessions,
    helpers,
    updateHelperAvailability,
    setCurrentView,
    setSelectedDoubtId,
  } = useApp();

  const currentHelper = helpers.find((h) => h.id === 'helper_rohan_mehta') || helpers[0];
  const isAvailable = currentHelper.availabilityStatus === 'available';

  const [activeDoubtToAnswer, setActiveDoubtToAnswer] = useState<Doubt | null>(null);

  // Incoming help requests (unresolved doubts awaiting peer explanations)
  const incomingRequests = doubts
    .filter((d) => d.status === 'open' || d.status === 'in_progress')
    .slice(0, 3);

  // Helper-specific sessions for Rohan Mehta
  const todaySessions = sessions.filter(
    (s) => s.helperId === 'helper_rohan_mehta' && (s.status === 'accepted' || s.status === 'pending')
  );

  const toggleAvailability = () => {
    updateHelperAvailability(
      currentHelper.id,
      isAvailable ? 'busy' : 'available'
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header with Availability Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Helper Dashboard
            </h1>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
              Peer Explainer Mode (Rohan Mehta)
            </span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
            Manage your peer help requests, tutoring sessions, and active availability slots.
          </p>
        </div>

        {/* Set Availability Toggle */}
        <div className="flex items-center gap-3 bg-white p-2.5 px-4 rounded-2xl border border-slate-300 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            Set Availability:
          </span>
          <button
            onClick={toggleAvailability}
            className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              isAvailable
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                : 'bg-slate-100 text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isAvailable ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
              }`}
            />
            <span>{isAvailable ? 'Available' : 'Unavailable'}</span>
          </button>
        </div>
      </div>

      {/* 4 Stat Metric Cards (Screen 6 stats row) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slideUp">
        {/* Pending Requests */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:border-brand-500/40 transition-all dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Pending Requests
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-brand-600 dark:text-brand-400">
              {incomingRequests.length}
            </span>
            <span className="text-[10px] font-medium text-slate-500">Unanswered</span>
          </div>
        </div>

        {/* Today's Sessions */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Today's Sessions
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {todaySessions.length}
            </span>
            <span className="text-[10px] font-medium text-slate-500">Scheduled</span>
          </div>
        </div>

        {/* Doubts Answered */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Doubts Answered
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              12
            </span>
            <span className="text-[10px] font-medium text-slate-500">Demonstration count</span>
          </div>
        </div>

        {/* Helper Rating */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Peer Rating
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="flex items-center gap-1 text-2xl font-extrabold text-amber-500">
              <Star className="w-5 h-5 fill-current" />
              4.8
            </span>
            <span className="text-[10px] font-medium text-slate-500">(32 reviews)</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Incoming Help Requests & Today's Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slideUp anim-delay-150">
        {/* Incoming Help Requests */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Incoming Help Requests ({incomingRequests.length})
            </h2>
            <button
              onClick={() => setCurrentView('doubt-board')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {incomingRequests.map((doubt) => (
              <div
                key={doubt.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-brand-500/50 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-900">
                        {doubt.subject}
                      </span>
                      {doubt.topic && (
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {doubt.topic}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-500">Just now</span>
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                      {doubt.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-1">
                      {doubt.whereStuck || doubt.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => setActiveDoubtToAnswer(doubt)}
                      className="rounded-lg bg-brand-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors"
                    >
                      Review
                    </button>
                    <button
                      onClick={() => {
                        setSelectedDoubtId(doubt.id);
                        setCurrentView('doubt-detail');
                      }}
                      className="text-[10px] font-semibold text-slate-600 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 text-center"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Sessions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Today's Sessions ({todaySessions.length})
            </h2>
            <button
              onClick={() => setCurrentView('sessions')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {todaySessions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-800">
                <p className="text-xs text-slate-500 font-medium">No sessions scheduled for today.</p>
              </div>
            ) : (
              todaySessions.map((session) => (
                <div
                  key={session.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 font-bold text-sm">
                        {session.studentName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {session.studentName}
                        </h4>
                        <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                          {session.subject} • {session.topic}
                        </p>
                        <div className="mt-1 flex items-center gap-2 text-[11px] font-semibold text-brand-700 dark:text-brand-400">
                          <Clock className="w-3 h-3" />
                          <span>{session.timeSlot} ({session.durationMinutes} mins)</span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={session.locationOrLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                    >
                      <Video className="w-3 h-3" />
                      <span>Join Call</span>
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Answer Doubt Modal */}
      {activeDoubtToAnswer && (
        <AnswerDoubtModal
          doubt={activeDoubtToAnswer}
          onClose={() => setActiveDoubtToAnswer(null)}
        />
      )}
    </div>
  );
};
