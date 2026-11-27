import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  Video,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Info,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SUBJECT_CATEGORIES } from '@shared/constants';

interface BookingModalProps {
  helperId: string;
  defaultSubject?: string;
  defaultTopic?: string;
  defaultSlot?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  helperId,
  defaultSubject,
  defaultTopic,
  defaultSlot,
  onClose,
}) => {
  const { helpers, createHelpRequest, setCurrentView, showToast } = useApp();
  const helper = helpers.find((h) => h.id === helperId);

  const [subject, setSubject] = useState(
    defaultSubject || helper?.subjects[0] || SUBJECT_CATEGORIES[0]
  );
  const [topic, setTopic] = useState(defaultTopic || helper?.topics[0] || '');
  const [title, setTitle] = useState(
    defaultTopic ? `Help with ${defaultTopic}` : ''
  );
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('Today');
  const [timeSlot, setTimeSlot] = useState(
    defaultSlot || helper?.availableSlots[0] || '5:00 PM'
  );
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [format, setFormat] = useState<'online' | 'in_person'>(
    helper?.preferredFormat === 'in_person' ? 'in_person' : 'online'
  );
  const [submitting, setSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<{
    requestId: string;
    title: string;
    slot: string;
  } | null>(null);

  if (!helper) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !topic.trim() || !description.trim()) {
      showToast('Please complete the title, topic, and question details.', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      const res = await createHelpRequest({
        helperId: helper.id,
        title: title.trim(),
        description: description.trim(),
        subject,
        topic: topic.trim(),
        date,
        timeSlot,
        durationMinutes,
        format,
      });
      if (res) {
        setSubmittedRequest({
          requestId: res.requestId,
          title: title.trim(),
          slot: `${date}, ${timeSlot}`,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doubtconnect-request-help-title"
    >
      <div className="w-full max-w-xl bg-white dark:bg-[#1E2128] rounded-3xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between bg-[#F7F6F2] dark:bg-[#16181D]/50">
          <div>
            <h2
              id="doubtconnect-request-help-title"
              className="text-lg font-bold text-[#1E2128] dark:text-[#F7F6F2]"
            >
              {submittedRequest ? 'Help Request Submitted' : `Request Help from ${helper.name}`}
            </h2>
            <p className="text-xs text-[#737783] dark:text-[#9EA1AA]">
              {submittedRequest
                ? 'Sent via DoubtConnect Peer Mentoring'
                : `${helper.department} • ${helper.availabilityText}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl text-[#9EA1AA] hover:bg-[#E2E0D8]/60 dark:hover:bg-[#262A33]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedRequest ? (
          /* Confirmation Screen (I-02) */
          <div className="p-7 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-[#159C82]/15 text-[#159C82] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                Request Sent to {helper.name}!
              </h3>
              <p className="text-sm text-[#575B66] dark:text-[#9EA1AA] mt-1">
                Status is currently <strong className="text-amber-600 dark:text-amber-400">Pending Mentor Review</strong>.
              </p>
            </div>

            <div className="text-left p-4 rounded-2xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#737783]">Mentor</span>
                <span className="font-semibold text-[#1E2128] dark:text-[#F7F6F2]">{helper.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#737783]">Topic</span>
                <span className="font-semibold text-[#1E2128] dark:text-[#F7F6F2]">{subject} • {topic}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#737783]">Requested Time</span>
                <span className="font-semibold text-[#1E2128] dark:text-[#F7F6F2]">{submittedRequest.slot}</span>
              </div>
            </div>

            <div className="text-left p-3.5 rounded-xl bg-[#6554D9]/8 border border-[#6554D9]/20 flex items-start gap-2.5 text-xs text-[#2E323D] dark:text-[#D1D5DB]">
              <Info className="w-4 h-4 text-[#6554D9] shrink-0 mt-0.5" />
              <span>
                {helper.name} will review your doubt and either accept or propose another slot. You will be notified automatically.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  setCurrentView('my-doubts');
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#6554D9] hover:bg-[#5543CA] text-white text-sm font-semibold"
              >
                Track in My Requests
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-[#CECBC0] dark:border-[#2E323D] text-sm font-semibold text-[#2E323D] dark:text-[#EFEEE9] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                  Subject *
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                >
                  {SUBJECT_CATEGORIES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                  Topic *
                </label>
                <input
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., BST Deletion, Deadlocks"
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                Request Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Short summary of what you need help with"
                className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                Describe Where You Are Stuck *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share what you already tried and which step confuses you..."
                className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Day
                </label>
                <select
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                >
                  <option value="Today">Today</option>
                  <option value="Tomorrow">Tomorrow</option>
                  <option value="This Weekend">This Weekend</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Slot
                </label>
                <input
                  type="text"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                  Duration
                </label>
                <select
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                >
                  <option value={20}>20 min</option>
                  <option value={30}>30 min</option>
                  <option value={45}>45 min</option>
                  <option value={60}>60 min</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1.5">
                Preferred Session Format
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setFormat('online')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-semibold ${
                    format === 'online'
                      ? 'border-[#6554D9] bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC]'
                      : 'border-[#E2E0D8] dark:border-[#2E323D] text-[#575B66] dark:text-[#D1D5DB]'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  Live Online Session
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('in_person')}
                  className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-semibold ${
                    format === 'in_person'
                      ? 'border-[#6554D9] bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC]'
                      : 'border-[#E2E0D8] dark:border-[#2E323D] text-[#575B66] dark:text-[#D1D5DB]'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  On-Campus Meet
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E0D8] dark:border-[#262A33] flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-[#575B66] dark:text-[#D1D5DB] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-[#6554D9] hover:bg-[#5543CA] disabled:opacity-60 text-white text-sm font-semibold"
              >
                {submitting ? 'Sending...' : 'Send Help Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
