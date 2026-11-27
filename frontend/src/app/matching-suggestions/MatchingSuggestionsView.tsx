import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { calculateHelperMatches } from '../../utils/matching';
import { Star, CheckCircle2, ArrowRight, BookOpen } from 'lucide-react';
import { BookingModal } from '../../components/sessions/BookingModal';
import { HelperProfileModal } from '../../components/helpers/HelperProfileModal';

export const MatchingSuggestionsView: React.FC = () => {
  const { doubts, helpers, selectedDoubtId, lastCreatedDoubtId, user, setCurrentView } = useApp();

  const doubt =
    doubts.find((d) => d.id === selectedDoubtId || d.id === lastCreatedDoubtId) || doubts[0];

  const peerHelpers = helpers.filter((h) => !h.isCurrentUser && h.id !== user.id);
  const matches = calculateHelperMatches(doubt || {}, peerHelpers);

  const [bookingModalHelperId, setBookingModalHelperId] = useState<string | null>(null);
  const [profileModalHelperId, setProfileModalHelperId] = useState<string | null>(null);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#20232B] dark:text-[#F2F3F5]">
          Recommended Helpers
        </h1>
        <p className="text-xs sm:text-sm text-[#737783] dark:text-[#9CA3AF] mt-1">
          Peers matched based on subject expertise, topic coverage, and current availability.
        </p>
      </div>

      {doubt && (
        <div className="rounded-2xl border border-[#D5CDF7] bg-[#F4F2FD] p-4 dark:border-[#3A2D8E] dark:bg-[#262A33] flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6554D9] text-white flex-shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
                {doubt.title}
              </h3>
              <p className="text-xs text-[#6554D9] dark:text-[#D5CDF7] font-semibold mt-0.5">
                {doubt.subject} &bull; {doubt.topic}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCurrentView('doubt-detail', { doubtId: doubt.id })}
            className="text-xs font-bold text-[#6554D9] dark:text-[#907EE7] flex items-center gap-1 flex-shrink-0"
          >
            <span>View Doubt</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="space-y-4">
        {matches.map((match, idx) => {
          const helper = match.helper;
          return (
            <div
              key={helper.id}
              className={`rounded-2xl border p-5 bg-white dark:bg-[#1E2128] ${
                idx === 0
                  ? 'border-[#6554D9]'
                  : 'border-[#E2E0D8] dark:border-[#2E323D]'
              }`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <img
                    src={helper.avatar}
                    alt={helper.name}
                    className="h-12 w-12 rounded-xl object-cover border border-[#E2E0D8]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#EBF9F6] px-2 py-0.5 text-[10px] font-bold text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]">
                        {match.matchLevel}
                      </span>
                      <span className="text-xs font-bold text-[#737783]">
                        {match.score}% match
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5] mt-1">
                      {helper.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5 text-xs">
                      <span className="flex items-center gap-1 font-bold text-[#D99A35]">
                        <Star className="w-3 h-3 fill-current" />
                        {helper.rating}
                      </span>
                      <span className="text-[#737783]">({helper.reviewCount})</span>
                      <span className="text-[#159C82] font-semibold">{helper.availabilityText}</span>
                    </div>
                  </div>
                </div>

                <div className="w-full sm:w-64 rounded-xl bg-[#F7F6F2] p-3 text-xs dark:bg-[#262A33] space-y-1">
                  {match.reasons.map((reason, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-1.5 text-[#3E424D] dark:text-[#D1D5DB]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#159C82] flex-shrink-0 mt-0.5" />
                      <span className="text-[11px]">{reason}</span>
                    </div>
                  ))}
                </div>

                <div className="flex sm:flex-col gap-2 w-full sm:w-auto flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setProfileModalHelperId(helper.id)}
                    className="flex-1 sm:flex-none rounded-xl bg-[#6554D9] px-4 py-2 text-xs font-bold text-white hover:bg-[#5746C8]"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#E2E0D8] dark:border-[#2E323D]">
        <button
          type="button"
          onClick={() => setCurrentView('my-doubts')}
          className="text-xs font-bold text-[#737783] hover:text-[#20232B] dark:hover:text-white"
        >
          &larr; Go to My Requests
        </button>
        <button
          type="button"
          onClick={() => setCurrentView('find-helpers')}
          className="text-xs font-bold text-[#6554D9] dark:text-[#907EE7]"
        >
          Browse All Mentors &rarr;
        </button>
      </div>

      {bookingModalHelperId && (
        <BookingModal
          helperId={bookingModalHelperId}
          defaultSubject={doubt?.subject}
          defaultTopic={doubt?.topic}
          onClose={() => setBookingModalHelperId(null)}
        />
      )}

      {profileModalHelperId && (
        <HelperProfileModal
          helperId={profileModalHelperId}
          onClose={() => setProfileModalHelperId(null)}
          onRequestBooking={(id) => {
            setProfileModalHelperId(null);
            setBookingModalHelperId(id);
          }}
        />
      )}
    </div>
  );
};
