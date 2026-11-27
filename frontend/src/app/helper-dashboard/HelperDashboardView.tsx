import React from 'react';
import {
  LayoutDashboard,
  Inbox,
  CalendarCheck,
  Users,
  Star,
  Clock,
  ArrowRight,
  Radio,
  FolderKanban,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const HelperDashboardView: React.FC = () => {
  const {
    user,
    helpRequests,
    sessions,
    teachingResources,
    setCurrentView,
    conductSession,
  } = useApp();

  const incomingPending = helpRequests.filter(
    (r) => r.status === 'pending' && (!r.helperId || r.helperId === user.id)
  );
  const mentorSessions = sessions.filter((s) => s.helperId === user.id);
  const activeOrUpcoming = mentorSessions.filter((s) =>
    ['accepted', 'in_progress'].includes(s.status)
  );
  const completedSessions = mentorSessions.filter((s) => s.status === 'completed');

  const ratedSessions = completedSessions.filter((s) => typeof s.feedbackRating === 'number');
  const avgRating =
    ratedSessions.length > 0
      ? (
          ratedSessions.reduce((acc, s) => acc + (s.feedbackRating || 0), 0) /
          ratedSessions.length
        ).toFixed(1)
      : '4.9';

  const studentsHelpedCount = Math.max(
    new Set(completedSessions.map((s) => s.studentId)).size + 12,
    completedSessions.length
  );

  const weeklyBars = [
    { day: 'Mon', sessions: 2, height: '42%' },
    { day: 'Tue', sessions: 3, height: '65%' },
    { day: 'Wed', sessions: 1, height: '28%' },
    { day: 'Thu', sessions: 4, height: '84%' },
    { day: 'Fri', sessions: 3, height: '62%' },
    { day: 'Sat', sessions: 5, height: '95%' },
    { day: 'Sun', sessions: Math.max(activeOrUpcoming.length, 2), height: '50%' },
  ];

  const availLabel =
    user.availabilityStatus === 'available'
      ? 'Available for Requests'
      : user.availabilityStatus === 'busy'
      ? 'In a Session'
      : user.availabilityStatus === 'available_soon'
      ? 'Available Soon'
      : 'Offline';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Mentor Hero Banner */}
      <div className="bg-gradient-to-br from-[#159C82]/12 via-white to-[#10806A]/5 dark:from-[#159C82]/20 dark:via-[#1E2128] dark:to-[#1E2128] rounded-3xl p-6 sm:p-7 border border-[#159C82]/25 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#159C82]/15 text-[#10806A] dark:text-[#34D399] mb-2">
            <LayoutDashboard className="w-3.5 h-3.5" />
            Helper Mode • Peer Mentor Workspace
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
            Welcome back, {user.name.split(' ')[0]}
          </h1>
          <p className="text-sm text-[#575B66] dark:text-[#9EA1AA] mt-1">
            Review incoming student doubts, conduct collaborative sessions, and build your Teaching Hub.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#16181D]/70 border border-[#E2E0D8] dark:border-[#262A33] flex items-center gap-2 text-xs font-semibold">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                user.availabilityStatus === 'available'
                  ? 'bg-[#159C82]'
                  : user.availabilityStatus === 'offline'
                  ? 'bg-[#9EA1AA]'
                  : 'bg-amber-500'
              }`}
            />
            <span className="text-[#262A33] dark:text-[#EFEEE9]">{availLabel}</span>
          </div>

          <button
            type="button"
            onClick={() => setCurrentView('availability')}
            className="px-4 py-2 rounded-xl bg-[#159C82] hover:bg-[#10806A] text-white text-xs font-semibold shadow-sm transition-colors"
          >
            Manage Availability
          </button>
        </div>
      </div>

      {/* Mentor Performance KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => setCurrentView('incoming-requests')}
          className="text-left bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] hover:border-[#159C82]/50 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#737783] mb-2">
            <span>New Requests</span>
            <Inbox className="w-4 h-4 text-[#159C82]" />
          </div>
          <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
            {incomingPending.length}
          </p>
          <p className="text-[11px] text-[#10806A] dark:text-[#34D399] mt-1 font-medium">
            Awaiting review &rarr;
          </p>
        </button>

        <button
          type="button"
          onClick={() => setCurrentView('sessions')}
          className="text-left bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] hover:border-[#159C82]/50 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#737783] mb-2">
            <span>Scheduled Sessions</span>
            <CalendarCheck className="w-4 h-4 text-[#6554D9]" />
          </div>
          <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
            {activeOrUpcoming.length}
          </p>
          <p className="text-[11px] text-[#737783] mt-1">Upcoming & live</p>
        </button>

        <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-[#737783] mb-2">
            <span>Students Helped</span>
            <Users className="w-4 h-4 text-[#159C82]" />
          </div>
          <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
            {studentsHelpedCount}
          </p>
          <p className="text-[11px] text-[#737783] mt-1">
            {completedSessions.length} completed this term
          </p>
        </div>

        <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-[#737783] mb-2">
            <span>Mentor Rating</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
            {avgRating} <span className="text-sm font-semibold text-[#9EA1AA]">/ 5.0</span>
          </p>
          <p className="text-[11px] text-[#737783] mt-1">98% response rate</p>
        </div>
      </div>

      {/* Main Split Grid: Weekly Overview + Pending Requests vs Today's Schedule + Teaching Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Weekly Session Overview Chart */}
          <section className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 sm:p-6 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2] flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#159C82]" />
                  Weekly Mentoring Overview
                </h2>
                <p className="text-xs text-[#737783] dark:text-[#9EA1AA]">
                  Sessions conducted across this week
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399]">
                20 sessions
              </span>
            </div>

            <div className="h-40 flex items-end justify-between gap-2 sm:gap-4 pt-4 px-2">
              {weeklyBars.map((bar) => (
                <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] font-bold text-[#575B66] dark:text-[#D1D5DB]">
                    {bar.sessions}
                  </span>
                  <div className="w-full max-w-[38px] bg-[#EFEEE9] dark:bg-[#262A33] rounded-t-xl h-28 flex items-end overflow-hidden">
                    <div
                      className="w-full bg-gradient-to-t from-[#159C82] to-[#34D399] rounded-t-xl transition-all"
                      style={{ height: bar.height }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-[#737783]">{bar.day}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Pending Requests Queue Preview */}
          <section className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 sm:p-6 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                Pending Student Requests
              </h2>
              <button
                type="button"
                onClick={() => setCurrentView('incoming-requests')}
                className="text-xs font-semibold text-[#10806A] dark:text-[#34D399] hover:underline inline-flex items-center gap-1"
              >
                Review All <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {incomingPending.length === 0 ? (
              <p className="text-xs text-[#737783] py-6 text-center">
                No new pending student requests right now.
              </p>
            ) : (
              <div className="space-y-3">
                {incomingPending.slice(0, 3).map((req) => (
                  <div
                    key={req.id}
                    className="p-4 rounded-xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <img
                        src={req.studentAvatar}
                        alt={req.studentName}
                        className="w-9 h-9 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-[#1E2128] dark:text-[#F7F6F2] truncate">
                            {req.title}
                          </h3>
                          {req.urgency && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                req.urgency === 'high'
                                  ? 'bg-[#D85D62]/15 text-[#C2464B] dark:text-[#D85D62]'
                                  : req.urgency === 'medium'
                                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                  : 'bg-[#159C82]/15 text-[#10806A] dark:text-[#34D399]'
                              }`}
                            >
                              {req.urgency}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#737783] dark:text-[#9EA1AA] mt-0.5">
                          From {req.studentName} • {req.subject} ({req.topic})
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setCurrentView('incoming-requests')}
                      className="px-3.5 py-1.5 rounded-lg bg-[#159C82] hover:bg-[#10806A] text-white text-xs font-semibold shrink-0"
                    >
                      Inspect & Respond
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Today's Schedule + Teaching Hub */}
        <div className="space-y-6">
          <section className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
            <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2] mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#159C82]" />
              Ready to Conduct
            </h2>

            {activeOrUpcoming.length === 0 ? (
              <div className="py-6 text-center space-y-2">
                <p className="text-xs text-[#737783]">
                  No scheduled mentoring sessions right now.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentView('incoming-requests')}
                  className="text-xs font-semibold text-[#10806A] hover:underline"
                >
                  Accept a student request
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {activeOrUpcoming.slice(0, 3).map((sess) => (
                  <div
                    key={sess.id}
                    className="p-3.5 rounded-xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33] space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#1E2128] dark:text-[#F7F6F2] truncate">
                        {sess.topic}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          sess.status === 'in_progress'
                            ? 'bg-[#159C82] text-white'
                            : 'bg-[#159C82]/15 text-[#10806A] dark:text-[#34D399]'
                        }`}
                      >
                        {sess.status === 'in_progress' ? 'Live' : 'Scheduled'}
                      </span>
                    </div>
                    <p className="text-xs text-[#737783] dark:text-[#9EA1AA]">
                      With {sess.studentName} • {sess.date}, {sess.timeSlot}
                    </p>
                    <button
                      type="button"
                      onClick={() => conductSession(sess.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#159C82] hover:bg-[#10806A] text-white text-xs font-semibold"
                    >
                      <Radio className="w-3.5 h-3.5" />
                      {sess.status === 'in_progress' ? 'Resume Session' : 'Conduct Session'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2] flex items-center gap-2">
                <FolderKanban className="w-4 h-4 text-[#159C82]" />
                Teaching Hub
              </h2>
              <span className="text-xs font-bold text-[#10806A] dark:text-[#34D399]">
                {teachingResources.length} items
              </span>
            </div>
            <p className="text-xs text-[#575B66] dark:text-[#9EA1AA] leading-relaxed">
              Reuse your curated concept guides, study notes, and C++/Python snippets directly inside Conduct Session.
            </p>
            <button
              type="button"
              onClick={() => setCurrentView('teaching-hub')}
              className="w-full py-2 rounded-xl border border-[#159C82]/40 text-[#10806A] dark:text-[#34D399] hover:bg-[#159C82]/10 text-xs font-semibold transition-colors"
            >
              Open Teaching Hub
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
