import React from 'react';
import { useApp } from '../../context/AppContext';
import { formatSessionDate, formatRelativeTime } from '../../utils/date';
import {
  HelpCircle,
  Search,
  Calendar,
  Star,
  ChevronRight,
  Sparkles,
  Clock,
  CheckCircle2,
  BookmarkCheck,
  Video,
  MapPin,
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const {
    user,
    doubts,
    helpRequests,
    sessions,
    helpers,
    setCurrentView,
    setSelectedDoubtId,
    conductSession,
  } = useApp();

  const myDoubts = doubts.filter((d) => d.authorId === user.id);
  const myRequests = helpRequests.filter((r) => r.studentId === user.id);
  const mySessions = sessions.filter((s) => s.studentId === user.id);

  const openDoubtsCount = myDoubts.filter((d) => d.status === 'open' || d.status === 'in_progress').length;
  const pendingReqCount = myRequests.filter((r) => r.status === 'pending').length;
  const acceptedReqCount = myRequests.filter((r) => r.status === 'accepted').length;
  const upcomingSessions = mySessions.filter((s) => s.status === 'accepted' || s.status === 'in_progress' || s.status === 'pending');
  const completedSessionsCount = mySessions.filter((s) => s.status === 'completed').length;
  const resolvedDoubtsCount = myDoubts.filter((d) => d.status === 'resolved').length;
  const resolutionPercent =
    myDoubts.length > 0 ? Math.round((resolvedDoubtsCount / myDoubts.length) * 100) : 0;

  // Next upcoming accepted/in_progress session first, else pending
  const nextSession =
    upcomingSessions.find((s) => s.status === 'accepted' || s.status === 'in_progress') ||
    upcomingSessions[0];

  // Recent activity combining student's recent requests & doubts
  const recentActivity = myRequests.slice(0, 4);

  // Recommended helpers matching student's subjects of interest (excluding self)
  const recommendedHelpers = helpers
    .filter((h) => !h.isCurrentUser && h.id !== user.id)
    .sort((a, b) => {
      const aMatch = a.subjects.filter((s) => user.subjectsOfInterest.includes(s)).length;
      const bMatch = b.subjects.filter((s) => user.subjectsOfInterest.includes(s)).length;
      if (bMatch !== aMatch) return bMatch - aMatch;
      return b.rating - a.rating;
    })
    .slice(0, 3);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'accepted':
      case 'answered':
      case 'resolved':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF9F6] px-2.5 py-0.5 text-[11px] font-bold text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#159C82]" />
            {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
          </span>
        );
      case 'in_progress':
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF5E6] px-2.5 py-0.5 text-[11px] font-bold text-[#966418] dark:bg-[#3B2508] dark:text-[#EEB85C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99A35]" />
            {status === 'in_progress' ? 'In Progress' : 'Pending'}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EFEEE9] px-2.5 py-0.5 text-[11px] font-bold text-[#575B66] dark:bg-[#262A33] dark:text-[#9CA3AF]">
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
    }
  };

  return (
    <div data-testid="dashboard" className="space-y-6 max-w-6xl mx-auto">
      {/* Header Welcome Card */}
      <div className="rounded-2xl border border-[#E2E0D8] bg-white p-6 dark:border-[#2E323D] dark:bg-[#1E2128] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#20232B] dark:text-[#F2F3F5]">
              Hello, {user.name.split(' ')[0]}
            </h1>
            <span className="rounded-full bg-[#EAE6FB] px-2.5 py-0.5 text-[11px] font-bold text-[#6554D9] dark:bg-[#302674] dark:text-[#D5CDF7]">
              Student Mode
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#737783] dark:text-[#9CA3AF] mt-1">
            Track your academic doubts, upcoming peer sessions, and recommended coursework mentors.
          </p>
        </div>

        {/* Single Clear Primary CTA */}
        <button
          type="button"
          onClick={() => setCurrentView('ask-doubt')}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6554D9] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#5746C8] transition-colors flex-shrink-0"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Ask a Doubt</span>
        </button>
      </div>

      {/* Key Metrics Summary Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { label: 'Open Doubts', value: openDoubtsCount, icon: HelpCircle, accent: 'text-[#6554D9]', onClick: () => setCurrentView('my-doubts') },
          { label: 'Pending Requests', value: pendingReqCount, icon: Clock, accent: 'text-[#D99A35]', onClick: () => setCurrentView('my-doubts') },
          { label: 'Accepted Requests', value: acceptedReqCount, icon: BookmarkCheck, accent: 'text-[#159C82]', onClick: () => setCurrentView('my-doubts') },
          { label: 'Upcoming Sessions', value: upcomingSessions.length, icon: Calendar, accent: 'text-[#6554D9]', onClick: () => setCurrentView('sessions') },
          { label: 'Completed Sessions', value: completedSessionsCount, icon: CheckCircle2, accent: 'text-[#159C82]', onClick: () => setCurrentView('sessions') },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              type="button"
              key={stat.label}
              onClick={stat.onClick}
              className="text-left rounded-2xl border border-[#E2E0D8] bg-white p-4 hover:border-[#6554D9]/50 transition-colors dark:border-[#2E323D] dark:bg-[#1E2128]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#737783] dark:text-[#9CA3AF]">
                  {stat.label}
                </span>
                <Icon className={`w-4 h-4 ${stat.accent}`} />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-[#20232B] dark:text-[#F2F3F5]">
                {stat.value}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Recent Activity + Recommended Helpers */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Activity */}
          <div className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
                Recent Requests &amp; Doubts
              </h2>
              <button
                type="button"
                onClick={() => setCurrentView('my-doubts')}
                className="text-xs font-semibold text-[#6554D9] hover:underline dark:text-[#907EE7] flex items-center gap-0.5"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {recentActivity.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#E2E0D8] p-6 text-center dark:border-[#2E323D]">
                <p className="text-xs text-[#737783]">No recent requests yet. Submit a coursework doubt to get started.</p>
              </div>
            ) : (
              <div className="divide-y divide-[#EFEEE9] dark:divide-[#2E323D]">
                {recentActivity.map((req) => (
                  <div
                    key={req.id}
                    onClick={() => {
                      if (req.doubtId) {
                        setSelectedDoubtId(req.doubtId);
                        setCurrentView('doubt-detail');
                      } else {
                        setCurrentView('my-doubts');
                      }
                    }}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-[#737783]">
                        <span className="rounded-md bg-[#EFEEE9] px-2 py-0.5 text-[#20232B] dark:bg-[#262A33] dark:text-[#D1D5DB]">
                          {req.subject}
                        </span>
                        <span className="truncate">{req.topic}</span>
                        <span>&bull;</span>
                        <span>{formatRelativeTime(req.updatedAt)}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#20232B] group-hover:text-[#6554D9] dark:text-[#F2F3F5] dark:group-hover:text-[#907EE7] truncate mt-1">
                        {req.title}
                      </h3>
                      {req.helperName && (
                        <p className="text-[11px] text-[#737783] mt-0.5">
                          Mentor: {req.helperName}
                        </p>
                      )}
                    </div>
                    <div className="flex-shrink-0">{getStatusBadge(req.status)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recommended Helpers based on student's subjects */}
          <div className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
                  Recommended Peer Mentors
                </h2>
                <p className="text-[11px] text-[#737783] dark:text-[#9CA3AF]">
                  Matched to your subjects: {user.subjectsOfInterest.join(', ') || 'General Coursework'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentView('find-helpers')}
                className="text-xs font-semibold text-[#6554D9] hover:underline dark:text-[#907EE7] flex items-center gap-0.5"
              >
                <span>Browse All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {recommendedHelpers.map((helper) => (
                <div
                  key={helper.id}
                  className="rounded-xl border border-[#E2E0D8] bg-[#F7F6F2]/60 p-3.5 dark:border-[#2E323D] dark:bg-[#262A33]/60 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <img
                        src={helper.avatar}
                        alt={helper.name}
                        className="h-10 w-10 rounded-full object-cover border border-[#E2E0D8] dark:border-[#2E323D]"
                      />
                      <div className="min-w-0">
                        <h3 className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] truncate">
                          {helper.name}
                        </h3>
                        <p className="text-[11px] text-[#D99A35] font-semibold flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          <span>{helper.rating}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-2.5">
                      {helper.subjects.slice(0, 2).map((sub) => (
                        <span
                          key={sub}
                          className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-[#3E424D] border border-[#E2E0D8] dark:bg-[#1E2128] dark:text-[#D1D5DB] dark:border-[#2E323D]"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#E2E0D8] dark:border-[#2E323D]">
                    <span
                      className={`text-[10px] font-bold ${
                        helper.availabilityStatus === 'available'
                          ? 'text-[#159C82]'
                          : helper.availabilityStatus === 'busy' || helper.availabilityStatus === 'available_soon'
                          ? 'text-[#D99A35]'
                          : 'text-[#737783]'
                      }`}
                    >
                      {helper.availabilityText}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentView('find-helpers')}
                      className="text-[11px] font-bold text-[#6554D9] hover:underline dark:text-[#907EE7]"
                    >
                      Find &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Next Upcoming Session + Academic Progress + AI Helper Shortcut */}
        <div className="space-y-6">
          {/* Upcoming Session */}
          <div className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
                Upcoming Session
              </h2>
              <button
                type="button"
                onClick={() => setCurrentView('sessions')}
                className="text-xs font-semibold text-[#6554D9] hover:underline dark:text-[#907EE7]"
              >
                All Sessions
              </button>
            </div>

            {!nextSession ? (
              <div className="rounded-xl border border-dashed border-[#E2E0D8] p-5 text-center dark:border-[#2E323D]">
                <p className="text-xs text-[#737783]">No upcoming sessions scheduled.</p>
                <button
                  type="button"
                  onClick={() => setCurrentView('find-helpers')}
                  className="mt-2 text-xs font-bold text-[#6554D9] hover:underline"
                >
                  Find a mentor
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-[#E2E0D8] bg-[#F7F6F2]/70 p-4 dark:border-[#2E323D] dark:bg-[#262A33]/70 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={nextSession.helperAvatar}
                      alt={nextSession.helperName}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] truncate">
                        With {nextSession.helperName}
                      </p>
                      <p className="text-[11px] text-[#737783] truncate">
                        {nextSession.subject} &bull; {nextSession.topic}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(nextSession.status)}
                </div>

                <div className="flex items-center justify-between text-xs text-[#3E424D] dark:text-[#D1D5DB] pt-1">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-[#6554D9]" />
                    {formatSessionDate(nextSession.date)}, {nextSession.timeSlot}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-[#737783]">
                    {nextSession.format === 'online' ? <Video className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                    {nextSession.format === 'online' ? 'Workspace' : 'Library'}
                  </span>
                </div>

                {nextSession.status === 'accepted' || nextSession.status === 'in_progress' ? (
                  <button
                    type="button"
                    onClick={() => conductSession(nextSession.id)}
                    className="w-full rounded-xl bg-[#6554D9] py-2 text-xs font-bold text-white hover:bg-[#5746C8] transition-colors"
                  >
                    Join Session
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCurrentView('sessions')}
                    className="w-full rounded-xl border border-[#E2E0D8] bg-white py-2 text-xs font-bold text-[#20232B] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:bg-[#1E2128] dark:text-[#F2F3F5] dark:hover:bg-[#262A33]"
                  >
                    View Status (Pending Confirmation)
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Compact Academic Progress Summary */}
          <div className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
                Coursework Progress
              </h2>
              <span className="text-xs font-bold text-[#159C82]">{resolutionPercent}% Resolved</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#EFEEE9] dark:bg-[#262A33] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#159C82] transition-all duration-300"
                style={{ width: `${resolutionPercent}%` }}
              />
            </div>
            <p className="text-[11px] text-[#737783] dark:text-[#9CA3AF]">
              {resolvedDoubtsCount} of {myDoubts.length} submitted doubts resolved &bull; {completedSessionsCount} peer session{completedSessionsCount === 1 ? '' : 's'} completed.
            </p>
          </div>

          {/* Instant AI Assistance Shortcut */}
          <div className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF9F6] text-[#159C82] dark:bg-[#0B5346] dark:text-[#A3E4D7]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5]">
                  Need an immediate hint?
                </h3>
                <p className="text-[11px] text-[#737783]">Ask AI Study Assistant</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCurrentView('ai-helper')}
              className="rounded-xl border border-[#159C82] px-3 py-1.5 text-xs font-bold text-[#159C82] hover:bg-[#EBF9F6] dark:hover:bg-[#0B5346] transition-colors"
            >
              Open
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
