import React, { useState } from 'react';
import {
  X,
  Star,
  CheckCircle2,
  Clock,
  Calendar,
  BookOpen,
  Award,
  MessageSquare,
  Send,
  Video,
  MapPin,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface HelperProfileModalProps {
  helperId: string;
  onClose: () => void;
  onRequestBooking: (helperId: string, selectedSlot?: string) => void;
}

export const HelperProfileModal: React.FC<HelperProfileModalProps> = ({
  helperId,
  onClose,
  onRequestBooking,
}) => {
  const { helpers, sessions, user } = useApp();
  const helper = helpers.find((h) => h.id === helperId);
  const [chosenSlot, setChosenSlot] = useState<string>(
    helper?.availableSlots[0] || ''
  );

  if (!helper) return null;

  const isOwnListing = helper.id === user.id || helper.isCurrentUser;

  const recentReviews = sessions
    .filter((s) => s.helperId === helper.id && s.feedbackComment)
    .slice(0, 3);

  const availBadge = (() => {
    switch (helper.availabilityStatus) {
      case 'available':
        return 'bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399] border-[#159C82]/25';
      case 'busy':
      case 'available_soon':
        return 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25';
      default:
        return 'bg-[#E2E0D8] text-[#575B66] dark:bg-[#262A33] dark:text-[#9EA1AA] border-[#CECBC0] dark:border-[#2E323D]';
    }
  })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mentor-profile-title"
    >
      <div className="w-full max-w-2xl bg-white dark:bg-[#1E2128] rounded-3xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Banner */}
        <div className="px-6 py-5 border-b border-[#E2E0D8] dark:border-[#262A33] bg-gradient-to-br from-[#6554D9]/10 via-white to-[#159C82]/10 dark:from-[#6554D9]/15 dark:via-[#1E2128] dark:to-[#159C82]/15 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src={helper.avatar}
              alt={helper.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-white dark:ring-[#262A33] shadow-md shrink-0"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="mentor-profile-title"
                  className="text-xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2] truncate"
                >
                  {helper.name}
                </h2>
                {helper.badges.length > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#159C82]/15 text-[#10806A] dark:text-[#34D399]">
                    <CheckCircle2 className="w-3 h-3" />
                    {helper.badges[0] || 'Verified Mentor'}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#575B66] dark:text-[#9EA1AA] mt-0.5">
                {helper.department} • {helper.year}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${availBadge}`}>
                  {helper.availabilityText}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#575B66] dark:text-[#D1D5DB]">
                  <Clock className="w-3.5 h-3.5" />
                  {helper.reviewCount} reviews
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close mentor profile"
            className="p-2 rounded-xl text-[#737783] hover:bg-[#E2E0D8]/70 dark:hover:bg-[#262A33] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Performance Metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33] text-center">
              <div className="flex items-center justify-center gap-1 text-lg font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                {helper.rating.toFixed(1)}
              </div>
              <p className="text-[11px] text-[#737783] mt-0.5">Mentor Rating</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33] text-center">
              <div className="text-lg font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                {helper.completedSessions}
              </div>
              <p className="text-[11px] text-[#737783] mt-0.5">Sessions Conducted</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33] text-center">
              <div className="flex items-center justify-center gap-1 text-sm font-bold text-[#1E2128] dark:text-[#F7F6F2] mt-1">
                {helper.preferredFormat === 'in_person' ? (
                  <MapPin className="w-4 h-4 text-[#6554D9]" />
                ) : (
                  <Video className="w-4 h-4 text-[#6554D9]" />
                )}
                <span>
                  {helper.preferredFormat === 'both'
                    ? 'Online / Campus'
                    : helper.preferredFormat === 'online'
                    ? 'Online'
                    : 'In-Person'}
                </span>
              </div>
              <p className="text-[11px] text-[#737783] mt-0.5">Session Format</p>
            </div>
          </div>

          {/* Mentor Introduction */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#737783] mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              About & Mentoring Background
            </h3>
            <p className="text-sm text-[#2E323D] dark:text-[#D1D5DB] leading-relaxed bg-[#F7F6F2] dark:bg-[#16181D]/50 p-4 rounded-2xl border border-[#E2E0D8] dark:border-[#262A33]">
              {helper.bio}
            </p>
          </div>

          {/* Subjects & Expertise */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#737783] mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              Subjects & Topic Expertise
            </h3>
            <div className="flex flex-wrap gap-2">
              {helper.subjects.map((sub) => (
                <span
                  key={sub}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC]"
                >
                  {sub}
                </span>
              ))}
              {helper.topics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#EFEEE9] dark:bg-[#262A33] text-[#2E323D] dark:text-[#D1D5DB]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Available Time Slots */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#737783] mb-2 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Select a Preferred Time Slot
            </h3>
            {helper.availableSlots.length === 0 ? (
              <p className="text-xs text-[#737783]">
                No fixed slots listed—you can propose a custom time when requesting help.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {helper.availableSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setChosenSlot(slot)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      chosenSlot === slot
                        ? 'bg-[#6554D9] text-white border-[#6554D9]'
                        : 'bg-[#F7F6F2] dark:bg-[#262A33] text-[#2E323D] dark:text-[#D1D5DB] border-[#E2E0D8] dark:border-[#2E323D] hover:border-[#6554D9]/50'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Recent Student Reviews */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#737783] mb-2 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" />
              Recent Mentoring Feedback
            </h3>
            {recentReviews.length > 0 ? (
              <div className="space-y-2.5">
                {recentReviews.map((s) => (
                  <div
                    key={s.id}
                    className="p-3.5 rounded-xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33]"
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-[#1E2128] dark:text-[#F7F6F2]">
                        {s.studentName} • {s.topic}
                      </span>
                      {s.feedbackRating && (
                        <span className="inline-flex items-center gap-0.5 text-amber-500 font-bold">
                          <Star className="w-3 h-3 fill-amber-500" />
                          {s.feedbackRating}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#575B66] dark:text-[#9EA1AA]">
                      "{s.feedbackComment}"
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33] text-xs text-[#575B66] dark:text-[#9EA1AA]">
                Consistently rated {helper.rating.toFixed(1)}/5.0 across {helper.completedSessions} peer mentoring sessions in {helper.subjects.join(', ')}.
              </div>
            )}
          </div>
        </div>

        {/* Footer — ONE Request Help Primary Action */}
        <div className="px-6 py-4 border-t border-[#E2E0D8] dark:border-[#262A33] bg-[#F7F6F2] dark:bg-[#16181D]/50 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-[#575B66] dark:text-[#D1D5DB] hover:bg-[#E2E0D8]/70 dark:hover:bg-[#262A33]"
          >
            Close
          </button>

          {!isOwnListing ? (
            <button
              type="button"
              onClick={() => onRequestBooking(helper.id, chosenSlot)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6554D9] hover:bg-[#5543CA] text-white text-sm font-semibold shadow-md shadow-[#6554D9]/20"
            >
              <Send className="w-4 h-4" />
              Request Help
            </button>
          ) : (
            <span className="text-xs font-medium text-[#737783]">
              Switch to Helper Mode to manage your mentoring schedule.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
