import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatRelativeTime, formatSessionDate } from '../../utils/date';
import { RequestStatus } from '@shared/types';
import {
  Clock,
  CheckCircle2,
  XCircle,
  Video,
  MessageSquare,
  Plus,
  Search,
  User,
} from 'lucide-react';

export const MyDoubtsView: React.FC = () => {
  const {
    helpRequests,
    sessions,
    user,
    setCurrentView,
    setSelectedDoubtId,
    cancelHelpRequest,
    conductSession,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | RequestStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const myRequests = helpRequests.filter((r) => r.studentId === user.id);

  const filteredRequests = myRequests.filter((r) => {
    const matchesTab = activeTab === 'all' || r.status === activeTab;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.subject.toLowerCase().includes(q) ||
      r.topic.toLowerCase().includes(q) ||
      (r.helperName && r.helperName.toLowerCase().includes(q));
    return matchesTab && matchesSearch;
  });

  const tabs: { key: 'all' | RequestStatus; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'accepted', label: 'Accepted' },
    { key: 'in_progress', label: 'In Progress' },
    { key: 'answered', label: 'Answered' },
    { key: 'resolved', label: 'Resolved' },
    { key: 'declined', label: 'Declined' },
    { key: 'cancelled', label: 'Cancelled' },
  ];

  const getStatusBadge = (status: RequestStatus) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF5E6] px-2.5 py-0.5 text-[11px] font-bold text-[#966418] dark:bg-[#3B2508] dark:text-[#EEB85C]">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
      case 'accepted':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF9F6] px-2.5 py-0.5 text-[11px] font-bold text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]">
            <CheckCircle2 className="w-3 h-3" />
            Accepted
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F2FD] px-2.5 py-0.5 text-[11px] font-bold text-[#6554D9] dark:bg-[#302674] dark:text-[#D5CDF7]">
            In Progress
          </span>
        );
      case 'answered':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF9F6] px-2.5 py-0.5 text-[11px] font-bold text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]">
            Answered
          </span>
        );
      case 'resolved':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EFEEE9] px-2.5 py-0.5 text-[11px] font-bold text-[#3E424D] dark:bg-[#262A33] dark:text-[#D1D5DB]">
            Resolved
          </span>
        );
      case 'declined':
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FBEFEF] px-2.5 py-0.5 text-[11px] font-bold text-[#9E3439] dark:bg-[#3D1315] dark:text-[#EBB0B2]">
            <XCircle className="w-3 h-3" />
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
    }
  };

  const renderPrimaryAction = (req: (typeof myRequests)[number]) => {
    const linkedSession = req.sessionId
      ? sessions.find((s) => s.id === req.sessionId)
      : undefined;

    if (req.status === 'pending') {
      return (
        <div className="flex items-center gap-2">
          {req.doubtId && (
            <button
              type="button"
              onClick={() => {
                setSelectedDoubtId(req.doubtId!);
                setCurrentView('doubt-detail');
              }}
              className="rounded-xl border border-[#E2E0D8] px-3 py-1.5 text-xs font-bold text-[#3E424D] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
            >
              View Doubt
            </button>
          )}
          <button
            type="button"
            onClick={() => cancelHelpRequest(req.id)}
            className="rounded-xl border border-[#F5D6D7] bg-[#FBEFEF] px-3 py-1.5 text-xs font-bold text-[#C2464B] hover:bg-[#F5D6D7]/50 dark:border-[#7F2A2E] dark:bg-[#3D1315] dark:text-[#EBB0B2] dark:hover:bg-[#5E1E22]"
          >
            Cancel Request
          </button>
        </div>
      );
    }

    if ((req.status === 'accepted' || req.status === 'in_progress') && linkedSession && ['accepted', 'in_progress'].includes(linkedSession.status)) {
      return (
        <button
          type="button"
          onClick={() => conductSession(linkedSession.id)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#6554D9] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#5746C8] transition-colors"
        >
          <Video className="w-3.5 h-3.5" />
          <span>Join Session</span>
        </button>
      );
    }

    if (req.status === 'answered' && req.doubtId) {
      return (
        <button
          type="button"
          onClick={() => {
            setSelectedDoubtId(req.doubtId!);
            setCurrentView('doubt-detail');
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#159C82] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#11826C] transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Review &amp; Resolve</span>
        </button>
      );
    }

    if (req.status === 'declined' || req.status === 'cancelled') {
      return (
        <button
          type="button"
          onClick={() => setCurrentView('find-helpers')}
          className="rounded-xl border border-[#E2E0D8] px-3.5 py-1.5 text-xs font-bold text-[#6554D9] hover:bg-[#F4F2FD] dark:border-[#2E323D] dark:text-[#907EE7] dark:hover:bg-[#262A33]"
        >
          Find Another Mentor
        </button>
      );
    }

    if (req.doubtId) {
      return (
        <button
          type="button"
          onClick={() => {
            setSelectedDoubtId(req.doubtId!);
            setCurrentView('doubt-detail');
          }}
          className="rounded-xl border border-[#E2E0D8] px-3.5 py-1.5 text-xs font-bold text-[#3E424D] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
        >
          View Details
        </button>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#20232B] dark:text-[#F2F3F5]">
            My Requests
          </h1>
          <p className="text-xs sm:text-sm text-[#737783] dark:text-[#9CA3AF] mt-1">
            Track submitted doubts and peer-help requests across every stage.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCurrentView('ask-doubt')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#6554D9] px-4 py-2 text-xs font-bold text-white hover:bg-[#5746C8] transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Ask a Doubt</span>
        </button>
      </div>

      {/* Filter Tabs + Search */}
      <div className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#737783]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter your requests by title, subject, topic, or mentor..."
            className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] py-2 pl-10 pr-4 text-xs font-medium text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => {
            const count = myRequests.filter((r) => tab.key === 'all' || r.status === tab.key).length;
            if (tab.key !== 'all' && count === 0) return null;
            return (
              <button
                type="button"
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                  activeTab === tab.key
                    ? 'bg-[#6554D9] text-white'
                    : 'bg-[#F7F6F2] text-[#575B66] hover:bg-[#EFEEE9] dark:bg-[#262A33] dark:text-[#9CA3AF] dark:hover:bg-[#2E323D]'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Request List */}
      <div className="space-y-3">
        {filteredRequests.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CECBC0] bg-white p-10 text-center dark:border-[#2E323D] dark:bg-[#1E2128] space-y-2">
            <p className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
              No requests in this view
            </p>
            <p className="text-xs text-[#737783]">
              Submit a coursework doubt or request help from a peer mentor to see it tracked here.
            </p>
          </div>
        ) : (
          filteredRequests.map((req) => (
            <div
              key={req.id}
              className="rounded-2xl border border-[#E2E0D8] bg-white p-4 sm:p-5 dark:border-[#2E323D] dark:bg-[#1E2128] flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {getStatusBadge(req.status)}
                  <span className="rounded-md bg-[#F4F2FD] px-2 py-0.5 text-[11px] font-bold text-[#6554D9] dark:bg-[#302674] dark:text-[#D5CDF7]">
                    {req.subject}
                  </span>
                  <span className="rounded-md bg-[#EFEEE9] px-2 py-0.5 text-[11px] font-medium text-[#3E424D] dark:bg-[#262A33] dark:text-[#D1D5DB]">
                    {req.topic}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
                  {req.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#737783] dark:text-[#9CA3AF]">
                  <span className="inline-flex items-center gap-1 font-medium text-[#3E424D] dark:text-[#D1D5DB]">
                    <User className="w-3.5 h-3.5 text-[#737783]" />
                    Mentor: {req.helperName || 'Open to community mentors'}
                  </span>
                  <span>Requested: {formatSessionDate(req.createdAt.split('T')[0])}</span>
                  {req.requestedTimeSlot && req.requestedDate && (
                    <span>
                      Slot: {formatSessionDate(req.requestedDate)} at {req.requestedTimeSlot}
                    </span>
                  )}
                  <span>Updated {formatRelativeTime(req.updatedAt)}</span>
                </div>

                {req.status === 'declined' && req.declineReason && (
                  <p className="text-[11px] text-[#C2464B] dark:text-[#EBB0B2]">
                    Note: {req.declineReason}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end flex-shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#EFEEE9] dark:border-[#2E323D]">
                {renderPrimaryAction(req)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
