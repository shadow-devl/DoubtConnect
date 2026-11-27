import React from 'react';
import { useApp } from '../../context/AppContext';
import { formatSessionDate } from '../../utils/date';
import {
  HelpCircle,
  Search,
  ArrowRight,
  Clock,
  Calendar,
  Star,
  CheckCircle2,
  ChevronRight,
  BookOpen,
  Sparkles,
  Info,
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { user, doubts, sessions, helpers, setCurrentView, setSelectedDoubtId, setSelectedHelperId } = useApp();

  // Student specific open doubts
  const openDoubts = doubts
    .filter((d) => d.authorId === 'usr_student_aarav' && (d.status === 'open' || d.status === 'in_progress'))
    .slice(0, 3);

  // Student specific upcoming sessions
  const upcomingSessions = sessions
    .filter((s) => s.studentId === 'usr_student_aarav' && (s.status === 'accepted' || s.status === 'pending'))
    .slice(0, 2);

  const recommendedHelpers = helpers.slice(0, 3);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200 dark:border-rose-900">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Open
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-200 dark:border-amber-900">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            In Progress
          </span>
        );
      case 'answered':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Answered
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Resolved
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-r from-white via-indigo-50/50 to-brand-50/70 p-6 sm:p-8 dark:border-slate-800 dark:from-[#0F172A] dark:via-slate-900 dark:to-indigo-950/30 animate-fadeInUp">
        {/* Decorative floating glow */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/10 blur-2xl float-slow" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Welcome back, {user.name.split(' ')[0]}! 👋
              </h1>
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Get help from your peers and solve your coursework doubts outside classroom hours.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-3 bg-white/90 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="h-10 w-10 rounded-xl bg-brand-600 text-white flex items-center justify-center font-extrabold text-sm">
              P23
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-200">Stuck at Question Three?</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Peer explainers are online now</p>
            </div>
          </div>
        </div>

        {/* Primary Action Cards (Ask a Doubt & Find a Helper) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Ask a Doubt card */}
          <div
            onClick={() => setCurrentView('ask-doubt')}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 p-5 text-white shadow-lg shadow-brand-500/20 transition-all hover:scale-[1.01] hover:shadow-xl animate-slideUp"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-white/0 via-white/10 to-white/0" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
                  <HelpCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Ask a Doubt</h3>
                  <p className="text-xs text-indigo-100 font-medium">Post your question and get matched with peer explainers</p>
                </div>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white transition-transform group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Find a Helper card */}
          <div
            onClick={() => setCurrentView('find-helpers')}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 p-5 text-white shadow-lg shadow-indigo-900/20 transition-all hover:scale-[1.01] hover:shadow-xl dark:from-slate-800 dark:to-slate-900 animate-slideUp anim-delay-100"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md">
                  <Search className="h-6 w-6 text-indigo-300" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Find a Helper</h3>
                  <p className="text-xs text-slate-300 font-medium">Connect with available peer explainers by subject</p>
                </div>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-transform group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: My Open Doubts & Upcoming Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Open Doubts Section (2 cols) */}
        <div className="lg:col-span-2 space-y-3 animate-slideUp anim-delay-150">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                My Open Doubts ({openDoubts.length})
              </h2>
            </div>
            <button
              onClick={() => setCurrentView('my-doubts')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {openDoubts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center dark:border-slate-800">
                <p className="text-xs text-slate-500 font-medium">No open doubts right now. All caught up!</p>
              </div>
            ) : (
              openDoubts.map((doubt) => (
                <div
                  key={doubt.id}
                  onClick={() => {
                    setSelectedDoubtId(doubt.id);
                    setCurrentView('doubt-detail');
                  }}
                  className="group flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-brand-500/50 hover:shadow-md hover-lift dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="space-y-1.5 flex-1 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-900">
                        {doubt.subject}
                      </span>
                      {doubt.topic && (
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {doubt.topic}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-brand-400 line-clamp-1">
                      {doubt.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-1">
                      {doubt.whereStuck || doubt.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    {getStatusBadge(doubt.status)}
                    <span className="text-[10px] font-medium text-slate-500">
                      {doubt.responses.length} response{doubt.responses.length === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upcoming Sessions (1 col) */}
        <div className="space-y-3 animate-slideUp anim-delay-200">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Upcoming Sessions ({upcomingSessions.length})
            </h2>
            <button
              onClick={() => setCurrentView('sessions')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {upcomingSessions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center dark:border-slate-800">
                <p className="text-xs text-slate-500 font-medium">No sessions scheduled.</p>
                <button
                  onClick={() => setCurrentView('find-helpers')}
                  className="mt-2 text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
                >
                  Book a peer helper
                </button>
              </div>
            ) : (
              upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover-lift dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={session.helperAvatar}
                      alt={session.helperName}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-500/20"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          With {session.helperName}
                        </p>
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                          {session.status}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                        {session.subject} • {session.topic}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-brand-700 dark:text-brand-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{formatSessionDate(session.date)}, {session.timeSlot}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recommended Helpers Row */}
      <div className="space-y-3 pt-2 animate-slideUp anim-delay-250">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Recommended Helpers
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              (Sample peer profiles matching your subjects)
            </span>
          </div>
          <button
            onClick={() => setCurrentView('find-helpers')}
            className="text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1"
          >
            Browse All ({helpers.length}) <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {recommendedHelpers.map((helper) => (
            <div
              key={helper.id}
              onClick={() => {
                setSelectedHelperId(helper.id);
                setCurrentView('find-helpers', { helperId: helper.id });
              }}
              className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-brand-500/50 hover:shadow-md hover-lift dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start gap-3">
                <img
                  src={helper.avatar}
                  alt={helper.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-500/20 transition-transform group-hover:scale-110"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 truncate">
                      {helper.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{helper.rating}</span>
                    </div>
                  </div>

                  <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400 truncate mt-0.5">
                    {helper.subjects.join(', ')}
                  </p>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {helper.availabilityStatus === 'available' ? 'Available' : helper.availabilityText}
                    </span>
                    <span className="text-[11px] font-bold text-brand-600 dark:text-brand-400 group-hover:underline">
                      View Profile →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
