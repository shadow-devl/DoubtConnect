import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { calculateHelperMatches } from '../../utils/matching';
import {
  Sparkles,
  Star,
  CheckCircle2,
  Calendar,
  ArrowRight,
  BookOpen,
  MessageSquare,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';
import { BookingModal } from '../../components/sessions/BookingModal';
import { HelperProfileModal } from '../../components/helpers/HelperProfileModal';

export const MatchingSuggestionsView: React.FC = () => {
  const { doubts, helpers, selectedDoubtId, lastCreatedDoubtId, setCurrentView } = useApp();

  const doubt =
    doubts.find((d) => d.id === selectedDoubtId || d.id === lastCreatedDoubtId) ||
    doubts[0];

  const matches = calculateHelperMatches(doubt || {}, helpers);

  const [bookingModalHelperId, setBookingModalHelperId] = useState<string | null>(null);
  const [profileModalHelperId, setProfileModalHelperId] = useState<string | null>(null);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Recommended Helpers for Your Doubt
          </h1>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
            <Sparkles className="w-3 h-3 text-brand-600" />
            Matching Engine
          </span>
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
          Transparent compatibility scoring based on subject compatibility, topic coverage, and helper availability.
        </p>
      </div>

      {/* Target Doubt Banner */}
      {doubt && (
        <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-4 dark:border-brand-900/60 dark:bg-brand-950/30">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white flex-shrink-0 mt-0.5 shadow-sm">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {doubt.title}
              </h3>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-brand-800 shadow-sm dark:bg-slate-800 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
                  {doubt.subject}
                </span>
                {doubt.topic && (
                  <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {doubt.topic}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => setCurrentView('doubt-detail', { doubtId: doubt.id })}
              className="text-xs font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1 flex-shrink-0"
            >
              View Question <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Match Cards List */}
      <div className="space-y-4">
        {matches.map((match, idx) => {
          const helper = match.helper;
          const isBestMatch = idx === 0;

          return (
            <div
              key={helper.id}
              style={{ animationDelay: `${Math.min(idx, 6) * 80}ms` }}
              className={`rounded-2xl border p-5 shadow-sm transition-all hover:shadow-md hover-lift animate-slideUp ${
                isBestMatch
                  ? 'border-brand-500/60 bg-gradient-to-r from-white to-brand-50/40 dark:border-brand-500/50 dark:from-slate-900 dark:to-brand-950/20 ring-1 ring-brand-500/20 ring-glow'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                {/* Helper info */}
                <div className="flex items-start gap-3.5">
                  <img
                    src={helper.avatar}
                    alt={helper.name}
                    className="h-12 w-12 rounded-xl object-cover ring-2 ring-brand-500/20 flex-shrink-0 transition-transform hover:scale-105"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          isBestMatch
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300'
                            : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200'
                        }`}
                      >
                        {match.matchLevel}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {match.score}% compatibility
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                      {helper.name}
                    </h3>

                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{helper.rating}</span>
                      </div>
                      <span className="text-slate-500 text-xs">({helper.reviewCount} reviews)</span>
                      <span className="text-slate-300 dark:text-slate-700">•</span>
                      <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
                        {helper.availabilityText}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {helper.subjects.map((sub, sIdx) => (
                        <span
                          key={sIdx}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Why recommended transparent scoring points */}
                <div className="w-full sm:w-72 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Why recommended?
                  </span>
                  {match.reasons.map((reason, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-1.5 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-[11px] font-medium leading-tight">{reason}</span>
                    </div>
                  ))}
                </div>

                {/* Action button */}
                <div className="flex sm:flex-col gap-2 w-full sm:w-auto flex-shrink-0">
                  <button
                    onClick={() => setBookingModalHelperId(helper.id)}
                    className="flex-1 sm:flex-none rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors text-center"
                  >
                    Request Help
                  </button>
                  <button
                    onClick={() => setProfileModalHelperId(helper.id)}
                    className="flex-1 sm:flex-none rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 text-center"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alternative actions */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setCurrentView('my-doubts')}
          className="text-xs font-bold text-slate-700 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          ← Go to My Doubts
        </button>
        <button
          onClick={() => setCurrentView('find-helpers')}
          className="text-xs font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400"
        >
          Explore All Coursework Helpers →
        </button>
      </div>

      {/* Booking Modal */}
      {bookingModalHelperId && (
        <BookingModal
          helperId={bookingModalHelperId}
          defaultSubject={doubt?.subject}
          defaultTopic={doubt?.topic}
          onClose={() => setBookingModalHelperId(null)}
        />
      )}

      {/* Helper Profile Modal */}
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
