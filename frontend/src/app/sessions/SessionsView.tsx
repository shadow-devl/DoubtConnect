import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatSessionDate } from '../../utils/date';
import { Session, BookingStatus } from '@shared/types';
import {
  Calendar,
  Clock,
  Video,
  MapPin,
  CheckCircle2,
  XCircle,
  Star,
  X,
  FileText,
} from 'lucide-react';

export const SessionsView: React.FC = () => {
  const {
    sessions,
    updateSessionStatus,
    conductSession,
    currentRole,
    setCurrentView,
    user,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'upcoming' | 'pending' | 'completed' | 'cancelled'>('all');
  const [statusModalSession, setStatusModalSession] = useState<Session | null>(null);
  const [summaryModalSession, setSummaryModalSession] = useState<Session | null>(null);

  const roleFilteredSessions = sessions.filter((s) =>
    currentRole === 'helper' ? s.helperId === user.id : s.studentId === user.id
  );

  const displaySessions = roleFilteredSessions.filter((s) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'upcoming') return s.status === 'accepted' || s.status === 'in_progress';
    if (activeTab === 'cancelled') return s.status === 'cancelled' || s.status === 'declined';
    return s.status === activeTab;
  });

  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case 'accepted':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF9F6] px-2.5 py-0.5 text-[11px] font-bold text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#159C82]" />
            Accepted
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F2FD] px-2.5 py-0.5 text-[11px] font-bold text-[#6554D9] dark:bg-[#302674] dark:text-[#D5CDF7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6554D9]" />
            In Progress
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF5E6] px-2.5 py-0.5 text-[11px] font-bold text-[#966418] dark:bg-[#3B2508] dark:text-[#EEB85C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D99A35]" />
            Pending Confirmation
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EFEEE9] px-2.5 py-0.5 text-[11px] font-bold text-[#3E424D] dark:bg-[#262A33] dark:text-[#D1D5DB]">
            Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FBEFEF] px-2.5 py-0.5 text-[11px] font-bold text-[#9E3439] dark:bg-[#3D1315] dark:text-[#EBB0B2]">
            <XCircle className="w-3 h-3" />
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
    }
  };

  const tabCounts = {
    all: roleFilteredSessions.length,
    upcoming: roleFilteredSessions.filter((s) => s.status === 'accepted' || s.status === 'in_progress').length,
    pending: roleFilteredSessions.filter((s) => s.status === 'pending').length,
    completed: roleFilteredSessions.filter((s) => s.status === 'completed').length,
    cancelled: roleFilteredSessions.filter((s) => s.status === 'cancelled' || s.status === 'declined').length,
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#20232B] dark:text-[#F2F3F5]">
            My Sessions
          </h1>
          <p className="text-xs sm:text-sm text-[#737783] dark:text-[#9CA3AF] mt-1">
            {currentRole === 'helper'
              ? 'View your upcoming tutoring schedule, launch accepted sessions, and review past notes.'
              : 'Manage scheduled peer-help sessions, join accepted workspaces, and review summaries.'}
          </p>
        </div>

        {currentRole === 'student' && (
          <button
            type="button"
            onClick={() => setCurrentView('find-helpers')}
            className="rounded-xl border border-[#E2E0D8] bg-white px-4 py-2 text-xs font-bold text-[#6554D9] hover:bg-[#F4F2FD] dark:border-[#2E323D] dark:bg-[#1E2128] dark:text-[#907EE7] dark:hover:bg-[#262A33] self-start sm:self-auto"
          >
            Find a Mentor
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E2E0D8] dark:border-[#2E323D]">
        {(
          [
            { key: 'all', label: 'All' },
            { key: 'upcoming', label: 'Upcoming' },
            { key: 'pending', label: 'Pending' },
            { key: 'completed', label: 'Completed' },
            { key: 'cancelled', label: 'Cancelled' },
          ] as const
        ).map((tab) => (
          <button
            type="button"
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 px-2 text-xs font-bold transition-colors border-b-2 ${
              activeTab === tab.key
                ? 'border-[#6554D9] text-[#6554D9] dark:border-[#907EE7] dark:text-[#907EE7]'
                : 'border-transparent text-[#737783] hover:text-[#20232B] dark:hover:text-white'
            }`}
          >
            {tab.label} ({tabCounts[tab.key]})
          </button>
        ))}
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        {displaySessions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CECBC0] bg-white p-12 text-center dark:border-[#2E323D] dark:bg-[#1E2128] space-y-2">
            <p className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
              No sessions in this category
            </p>
            <p className="text-xs text-[#737783]">
              {currentRole === 'helper'
                ? 'Accepted incoming requests will appear here as scheduled sessions.'
                : 'Accepted peer-help requests will appear here when ready to join.'}
            </p>
          </div>
        ) : (
          displaySessions.map((session) => {
            const counterpartName =
              currentRole === 'helper' ? session.studentName : session.helperName;
            const counterpartAvatar =
              currentRole === 'helper' ? session.studentAvatar : session.helperAvatar;
            const canJoin = session.status === 'accepted' || session.status === 'in_progress';

            return (
              <div
                key={session.id}
                className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={counterpartAvatar}
                      alt={counterpartName}
                      className="h-11 w-11 rounded-xl object-cover border border-[#E2E0D8] dark:border-[#2E323D]"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
                          {currentRole === 'helper'
                            ? `With ${counterpartName} (Student)`
                            : `With ${counterpartName} (Mentor)`}
                        </h3>
                        {getStatusBadge(session.status)}
                      </div>
                      <p className="text-xs text-[#575B66] dark:text-[#9CA3AF] mt-0.5">
                        <strong className="text-[#20232B] dark:text-[#F2F3F5]">{session.subject}</strong> &bull; {session.topic}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl bg-[#F7F6F2] px-3 py-2 border border-[#E2E0D8] text-xs font-semibold text-[#20232B] dark:bg-[#262A33] dark:border-[#2E323D] dark:text-[#F2F3F5]">
                    <Calendar className="w-3.5 h-3.5 text-[#6554D9]" />
                    <span>{formatSessionDate(session.date)}</span>
                    <span className="text-[#9EA1AA]">&bull;</span>
                    <Clock className="w-3.5 h-3.5 text-[#159C82]" />
                    <span>
                      {session.timeSlot} ({session.durationMinutes}m)
                    </span>
                  </div>
                </div>

                {session.description && (
                  <p className="text-xs text-[#575B66] dark:text-[#9CA3AF] bg-[#F7F6F2] p-3 rounded-xl dark:bg-[#262A33]">
                    <strong className="text-[#20232B] dark:text-[#F2F3F5]">Session Notes:</strong>{' '}
                    {session.description}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EFEEE9] dark:border-[#2E323D]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#575B66] dark:text-[#9CA3AF]">
                    {session.format === 'online' ? (
                      <>
                        <Video className="w-3.5 h-3.5 text-[#6554D9]" />
                        Online Collaboration Workspace
                      </>
                    ) : (
                      <>
                        <MapPin className="w-3.5 h-3.5 text-[#159C82]" />
                        {session.locationOrLink || 'In-Person (Central Library)'}
                      </>
                    )}
                  </span>

                  {/* ONE primary action according to session status */}
                  <div className="flex items-center gap-2">
                    {canJoin && (
                      <>
                        {session.status === 'accepted' && (
                          <button
                            type="button"
                            onClick={() => updateSessionStatus(session.id, 'cancelled')}
                            className="rounded-xl border border-[#E2E0D8] px-3 py-1.5 text-xs font-semibold text-[#575B66] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#9CA3AF] dark:hover:bg-[#2E323D]"
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => conductSession(session.id)}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold text-white transition-colors ${
                            currentRole === 'helper'
                              ? 'bg-[#159C82] hover:bg-[#11826C]'
                              : 'bg-[#6554D9] hover:bg-[#5746C8]'
                          }`}
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>{currentRole === 'helper' ? 'Conduct Session' : 'Join Session'}</span>
                        </button>
                      </>
                    )}

                    {session.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => setStatusModalSession(session)}
                        className="rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-4 py-1.5 text-xs font-bold text-[#20232B] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5] dark:hover:bg-[#2E323D]"
                      >
                        View Status
                      </button>
                    )}

                    {session.status === 'completed' && (
                      <button
                        type="button"
                        onClick={() => setSummaryModalSession(session)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E0D8] bg-white px-4 py-1.5 text-xs font-bold text-[#20232B] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5] dark:hover:bg-[#2E323D]"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#159C82]" />
                        <span>View Summary</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pending Session Status Modal */}
      {statusModalSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#20232B]/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md rounded-2xl border border-[#E2E0D8] bg-white p-6 shadow-2xl dark:border-[#2E323D] dark:bg-[#1E2128] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#20232B] dark:text-[#F2F3F5]">
                Session Request Status
              </h3>
              <button
                type="button"
                onClick={() => setStatusModalSession(null)}
                className="p-1 text-[#737783] hover:text-[#20232B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-xl bg-[#FDF5E6] p-4 border border-[#FAE7C5] dark:bg-[#3B2508] dark:border-[#784F14] text-xs space-y-1.5">
              <p className="font-bold text-[#966418] dark:text-[#EEB85C]">
                Awaiting Mentor Confirmation
              </p>
              <p className="text-[#575B66] dark:text-[#F5D294]">
                {statusModalSession.helperName} has not yet accepted this {statusModalSession.date} ({statusModalSession.timeSlot}) session. Joining activates once accepted.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={async () => {
                  await updateSessionStatus(statusModalSession.id, 'cancelled');
                  setStatusModalSession(null);
                }}
                className="rounded-xl border border-[#F5D6D7] px-3.5 py-2 text-xs font-bold text-[#C2464B] hover:bg-[#FBEFEF] dark:border-[#7F2A2E] dark:text-[#EBB0B2] dark:hover:bg-[#3D1315]"
              >
                Cancel Request
              </button>
              <button
                type="button"
                onClick={() => setStatusModalSession(null)}
                className="rounded-xl bg-[#6554D9] px-4 py-2 text-xs font-bold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Completed Session Summary Modal */}
      {summaryModalSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#20232B]/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg rounded-2xl border border-[#E2E0D8] bg-white p-6 shadow-2xl dark:border-[#2E323D] dark:bg-[#1E2128] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#EFEEE9] dark:border-[#2E323D]">
              <div>
                <span className="text-[11px] font-bold uppercase text-[#159C82]">
                  Completed Session Summary
                </span>
                <h3 className="text-base font-bold text-[#20232B] dark:text-[#F2F3F5]">
                  {summaryModalSession.subject} &bull; {summaryModalSession.topic}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSummaryModalSession(null)}
                className="p-1 text-[#737783]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#F7F6F2] p-3 dark:bg-[#262A33]">
                <span className="text-[#737783] block text-[11px]">Participants</span>
                <p className="font-bold text-[#20232B] dark:text-[#F2F3F5] mt-0.5">
                  {summaryModalSession.studentName} &amp; {summaryModalSession.helperName}
                </p>
              </div>
              <div className="rounded-xl bg-[#F7F6F2] p-3 dark:bg-[#262A33]">
                <span className="text-[#737783] block text-[11px]">Date &amp; Duration</span>
                <p className="font-bold text-[#20232B] dark:text-[#F2F3F5] mt-0.5">
                  {formatSessionDate(summaryModalSession.date)} ({summaryModalSession.durationMinutes}m)
                </p>
              </div>
            </div>

            {summaryModalSession.notes && (
              <div className="rounded-xl border border-[#E2E0D8] p-3.5 dark:border-[#2E323D] text-xs space-y-1">
                <span className="font-bold text-[#20232B] dark:text-[#F2F3F5] block">
                  Shared Session Takeaways
                </span>
                <p className="text-[#575B66] dark:text-[#9CA3AF] whitespace-pre-line">
                  {summaryModalSession.notes}
                </p>
              </div>
            )}

            {summaryModalSession.feedbackRating && (
              <div className="rounded-xl bg-[#EBF9F6] p-3.5 dark:bg-[#0B5346] text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#11826C] dark:text-[#A3E4D7]">
                  <Star className="w-3.5 h-3.5 fill-current text-[#D99A35]" />
                  <span>Feedback Rating: {summaryModalSession.feedbackRating} / 5</span>
                </div>
                {summaryModalSession.feedbackComment && (
                  <p className="text-[#3E424D] dark:text-[#D1F2EB]">
                    "{summaryModalSession.feedbackComment}"
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSummaryModalSession(null)}
                className="rounded-xl bg-[#6554D9] px-5 py-2 text-xs font-bold text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
