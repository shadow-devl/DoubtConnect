import React, { useState, useMemo, useEffect } from 'react';
import {
  Inbox,
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  X,
  Paperclip,
  Video,
  MapPin,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HelpRequest } from '@shared/types';

export const IncomingRequestsView: React.FC = () => {
  const {
    user,
    helpRequests,
    acceptHelpRequest,
    declineHelpRequest,
    globalSearchQuery,
    conductSession,
    sessions,
  } = useApp();

  const [tab, setTab] = useState<'new' | 'active' | 'history' | 'all'>('new');
  const [searchQuery, setSearchQuery] = useState(globalSearchQuery);
  const [inspectRequest, setInspectRequest] = useState<HelpRequest | null>(null);
  const [acceptModalReq, setAcceptModalReq] = useState<HelpRequest | null>(null);
  const [declineModalReq, setDeclineModalReq] = useState<HelpRequest | null>(null);

  // Schedule form state when accepting
  const [scheduleDate, setScheduleDate] = useState('Today');
  const [scheduleTime, setScheduleTime] = useState('5:30 PM');
  const [scheduleDuration, setScheduleDuration] = useState(30);
  const [scheduleFormat, setScheduleFormat] = useState<'online' | 'in_person'>('online');
  const [declineReason, setDeclineReason] = useState('');

  useEffect(() => {
    if (globalSearchQuery) setSearchQuery(globalSearchQuery);
  }, [globalSearchQuery]);

  const relevantRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return helpRequests.filter((r) => {
      if (r.helperId && r.helperId !== user.id) return false;

      if (tab === 'new' && r.status !== 'pending') return false;
      if (tab === 'active' && !['accepted', 'in_progress'].includes(r.status)) return false;
      if (tab === 'history' && !['completed', 'declined', 'cancelled'].includes(r.status)) return false;

      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q) ||
        r.topic.toLowerCase().includes(q) ||
        r.studentName.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
      );
    });
  }, [helpRequests, user.id, tab, searchQuery]);

  const counts = useMemo(() => {
    const mine = helpRequests.filter((r) => !r.helperId || r.helperId === user.id);
    return {
      new: mine.filter((r) => r.status === 'pending').length,
      active: mine.filter((r) => ['accepted', 'in_progress'].includes(r.status)).length,
      history: mine.filter((r) => ['completed', 'declined', 'cancelled'].includes(r.status)).length,
      all: mine.length,
    };
  }, [helpRequests, user.id]);

  const openAcceptModal = (req: HelpRequest) => {
    setInspectRequest(null);
    setScheduleDate(req.requestedDate || 'Today');
    setScheduleTime(req.requestedTimeSlot || user.availableSlots[0] || '5:30 PM');
    setScheduleDuration(30);
    setScheduleFormat(req.preferredFormat === 'in_person' ? 'in_person' : 'online');
    setAcceptModalReq(req);
  };

  const handleConfirmAccept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptModalReq) return;
    const ok = await acceptHelpRequest(acceptModalReq.id, {
      date: scheduleDate,
      timeSlot: scheduleTime,
      durationMinutes: scheduleDuration,
      format: scheduleFormat,
    });
    if (ok) {
      setAcceptModalReq(null);
    }
  };

  const handleConfirmDecline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!declineModalReq) return;
    const ok = await declineHelpRequest(declineModalReq.id, declineReason.trim() || undefined);
    if (ok) {
      setDeclineModalReq(null);
      setDeclineReason('');
    }
  };

  const getUrgencyBadge = (urgency?: string) => {
    switch (urgency) {
      case 'high':
        return 'bg-[#D85D62]/15 text-[#C2464B] dark:text-[#D85D62] border-[#D85D62]/25';
      case 'medium':
        return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25';
      default:
        return 'bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399] border-[#159C82]/25';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-6 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399] mb-2">
            <Inbox className="w-3.5 h-3.5" />
            Mentor Inbox
          </div>
          <h1 className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
            Incoming Requests
          </h1>
          <p className="text-sm text-[#575B66] dark:text-[#9EA1AA] mt-1">
            Inspect what students have already tried, then accept & schedule or decline requests.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#9EA1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by student, subject, topic..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'new', label: `New (${counts.new})` },
            { id: 'active', label: `Accepted / In Progress (${counts.active})` },
            { id: 'history', label: `Completed / Declined (${counts.history})` },
            { id: 'all', label: `All (${counts.all})` },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
              tab === item.id
                ? 'bg-[#159C82] text-white border-[#159C82]'
                : 'bg-white dark:bg-[#1E2128] text-[#575B66] dark:text-[#D1D5DB] border-[#E2E0D8] dark:border-[#262A33] hover:border-[#159C82]/40'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Request Cards */}
      {relevantRequests.length === 0 ? (
        <div className="bg-white dark:bg-[#1E2128] rounded-2xl border border-dashed border-[#CECBC0] dark:border-[#2E323D] p-12 text-center">
          <Inbox className="w-10 h-10 text-[#159C82]/45 mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
            No requests in this view
          </h3>
          <p className="text-xs text-[#737783] mt-1">
            Switch tabs above or keep your availability open to receive new peer requests.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {relevantRequests.map((req) => {
            const linkedSession = sessions.find(
              (s) => s.id === req.sessionId || s.requestId === req.id
            );

            return (
              <article
                key={req.id}
                className="bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-2.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <img
                      src={req.studentAvatar}
                      alt={req.studentName}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                        {req.studentName}
                      </p>
                      <p className="text-[11px] text-[#737783]">
                        {req.subject} • {req.topic}
                      </p>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase ${getUrgencyBadge(
                        req.urgency
                      )}`}
                    >
                      {req.urgency || 'medium'} urgency
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EFEEE9] dark:bg-[#262A33] text-[#2E323D] dark:text-[#D1D5DB] capitalize">
                      {req.status.replace('_', ' ')}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                    {req.title}
                  </h3>
                  <p className="text-xs text-[#575B66] dark:text-[#9EA1AA] line-clamp-2 leading-relaxed">
                    {req.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#737783] pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {req.requestedDate && req.requestedTimeSlot
                        ? `Requested: ${req.requestedDate}, ${req.requestedTimeSlot}`
                        : `Submitted ${new Date(req.createdAt).toLocaleDateString()}`}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      {req.preferredFormat === 'in_person' ? (
                        <MapPin className="w-3.5 h-3.5" />
                      ) : (
                        <Video className="w-3.5 h-3.5" />
                      )}
                      {req.preferredFormat === 'in_person' ? 'In-Person' : 'Live Online'}
                    </span>
                    {req.attachmentName && (
                      <span className="inline-flex items-center gap-1 text-[#10806A] dark:text-[#34D399]">
                        <Paperclip className="w-3.5 h-3.5" />
                        {req.attachmentName}
                      </span>
                    )}
                  </div>
                </div>

                {/* Single Clear Action Set */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setInspectRequest(req)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CECBC0] dark:border-[#2E323D] text-xs font-semibold text-[#2E323D] dark:text-[#EFEEE9] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Details
                  </button>

                  {req.status === 'pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setInspectRequest(null);
                          setDeclineModalReq(req);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DF8589] dark:border-[#7F2A2E] text-xs font-semibold text-[#C2464B] dark:text-[#D85D62] hover:bg-[#FBEFEF] dark:hover:bg-[#3D1315]/40"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Decline
                      </button>
                      <button
                        type="button"
                        onClick={() => openAcceptModal(req)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#159C82] hover:bg-[#10806A] text-white text-xs font-semibold"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Accept Request
                      </button>
                    </>
                  )}

                  {['accepted', 'in_progress'].includes(req.status) && linkedSession && (
                    <button
                      type="button"
                      onClick={() => conductSession(linkedSession.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#159C82] hover:bg-[#10806A] text-white text-xs font-semibold"
                    >
                      Conduct Session
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Request Details Modal (Screen 3: full student context) */}
      {inspectRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl bg-white dark:bg-[#1E2128] rounded-3xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between bg-[#F7F6F2] dark:bg-[#16181D]/50">
              <div className="flex items-center gap-3">
                <img
                  src={inspectRequest.studentAvatar}
                  alt={inspectRequest.studentName}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                    Request Details • {inspectRequest.studentName}
                  </h2>
                  <p className="text-xs text-[#737783]">
                    {inspectRequest.subject} &bull; {inspectRequest.topic}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInspectRequest(null)}
                className="p-2 rounded-xl text-[#9EA1AA] hover:bg-[#E2E0D8]/70 dark:hover:bg-[#262A33]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="flex flex-wrap gap-2">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border uppercase ${getUrgencyBadge(
                    inspectRequest.urgency
                  )}`}
                >
                  {inspectRequest.urgency || 'medium'} priority
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFEEE9] dark:bg-[#262A33] text-[#2E323D] dark:text-[#D1D5DB]">
                  {inspectRequest.preferredFormat === 'in_person' ? 'In-Person Meet' : 'Live Online Session'}
                </span>
                {inspectRequest.requestedDate && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFEEE9] dark:bg-[#262A33] text-[#2E323D] dark:text-[#D1D5DB]">
                    Slot: {inspectRequest.requestedDate} • {inspectRequest.requestedTimeSlot}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                  {inspectRequest.title}
                </h3>
                <p className="text-sm text-[#2E323D] dark:text-[#D1D5DB] mt-2 whitespace-pre-line leading-relaxed bg-[#F7F6F2] dark:bg-[#16181D]/60 p-4 rounded-2xl border border-[#E2E0D8] dark:border-[#262A33]">
                  {inspectRequest.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#159C82]/5 border border-[#159C82]/20 space-y-1.5">
                  <p className="text-xs font-bold text-[#10806A] dark:text-[#34D399] flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    What Student Already Tried
                  </p>
                  <p className="text-xs text-[#2E323D] dark:text-[#D1D5DB] leading-relaxed">
                    {inspectRequest.whatTried ||
                      'Student reviewed lecture notes and attempted the initial steps independently.'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-1.5">
                  <p className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Specific Bottleneck
                  </p>
                  <p className="text-xs text-[#2E323D] dark:text-[#D1D5DB] leading-relaxed">
                    {inspectRequest.whereStuck ||
                      'Needs guided walkthrough on core edge cases and dry-run verification.'}
                  </p>
                </div>
              </div>

              {(inspectRequest.attachmentName || inspectRequest.imageAttachment) && (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-[#737783] uppercase tracking-wider">
                    Attached Context
                  </p>
                  {inspectRequest.attachmentName && (
                    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#EFEEE9] dark:bg-[#262A33] text-xs font-medium">
                      <Paperclip className="w-3.5 h-3.5 text-[#159C82]" />
                      {inspectRequest.attachmentName}
                    </div>
                  )}
                  {inspectRequest.imageAttachment && (
                    <img
                      src={inspectRequest.imageAttachment}
                      alt="Student attachment"
                      className="max-h-52 rounded-xl border border-[#E2E0D8] dark:border-[#2E323D] object-contain"
                    />
                  )}
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-[#E2E0D8] dark:border-[#262A33] bg-[#F7F6F2] dark:bg-[#16181D]/60 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setInspectRequest(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-[#575B66] dark:text-[#D1D5DB]"
              >
                Close
              </button>
              {inspectRequest.status === 'pending' && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const target = inspectRequest;
                      setInspectRequest(null);
                      setDeclineModalReq(target);
                    }}
                    className="px-4 py-2 rounded-xl border border-[#DF8589] dark:border-[#7F2A2E] text-[#C2464B] dark:text-[#D85D62] text-sm font-semibold"
                  >
                    Decline Request
                  </button>
                  <button
                    type="button"
                    onClick={() => openAcceptModal(inspectRequest)}
                    className="px-5 py-2 rounded-xl bg-[#159C82] hover:bg-[#10806A] text-white text-sm font-semibold"
                  >
                    Accept & Schedule
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Accept & Schedule Modal */}
      {acceptModalReq && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleConfirmAccept}
            className="w-full max-w-md bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                Schedule Session with {acceptModalReq.studentName}
              </h2>
              <button
                type="button"
                onClick={() => setAcceptModalReq(null)}
                className="p-1.5 rounded-lg text-[#9EA1AA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Day</label>
                  <select
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  >
                    <option value="Today">Today</option>
                    <option value="Tomorrow">Tomorrow</option>
                    <option value="This Weekend">This Weekend</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Time Slot</label>
                  <input
                    type="text"
                    required
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Duration</label>
                  <select
                    value={scheduleDuration}
                    onChange={(e) => setScheduleDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  >
                    <option value={20}>20 min</option>
                    <option value={30}>30 min</option>
                    <option value={45}>45 min</option>
                    <option value={60}>60 min</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Format</label>
                  <select
                    value={scheduleFormat}
                    onChange={(e) => setScheduleFormat(e.target.value as 'online' | 'in_person')}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  >
                    <option value="online">Live Online</option>
                    <option value="in_person">In-Person Meet</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E2E0D8] dark:border-[#262A33] flex justify-end gap-2 bg-[#F7F6F2] dark:bg-[#16181D]/60">
              <button
                type="button"
                onClick={() => setAcceptModalReq(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#575B66] dark:text-[#D1D5DB]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#159C82] hover:bg-[#10806A] text-white text-xs font-semibold"
              >
                Confirm & Schedule
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Decline Modal */}
      {declineModalReq && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleConfirmDecline}
            className="w-full max-w-md bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                Decline Request
              </h2>
              <button
                type="button"
                onClick={() => setDeclineModalReq(null)}
                className="p-1.5 rounded-lg text-[#9EA1AA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <p className="text-xs text-[#575B66] dark:text-[#9EA1AA]">
                Provide a brief helpful note for {declineModalReq.studentName} (optional).
              </p>
              <textarea
                rows={3}
                value={declineReason}
                onChange={(e) => setDeclineReason(e.target.value)}
                placeholder="e.g., Unavailable at that hour — feel free to request another slot or check Find Mentors."
                className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
              />
            </div>
            <div className="px-6 py-4 border-t border-[#E2E0D8] dark:border-[#262A33] flex justify-end gap-2 bg-[#F7F6F2] dark:bg-[#16181D]/60">
              <button
                type="button"
                onClick={() => setDeclineModalReq(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#575B66] dark:text-[#D1D5DB]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#D85D62] hover:bg-[#C2464B] text-white text-xs font-semibold"
              >
                Confirm Decline
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
