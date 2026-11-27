import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Star,
  Clock,
  Video,
  MapPin,
  Languages,
  Award,
  CheckCircle2,
  Calendar,
  MessageSquare,
} from 'lucide-react';

interface HelperProfileModalProps {
  helperId: string | null;
  onClose: () => void;
  onRequestBooking: (helperId: string) => void;
}

export const HelperProfileModal: React.FC<HelperProfileModalProps> = ({
  helperId,
  onClose,
  onRequestBooking,
}) => {
  const { helpers } = useApp();

  if (!helperId) return null;
  const helper = helpers.find((h) => h.id === helperId);
  if (!helper) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 animate-scaleIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Profile Info */}
        <div className="flex items-start gap-4">
          <img
            src={helper.avatar}
            alt={helper.name}
            className="h-16 w-16 rounded-2xl object-cover ring-2 ring-brand-500/20"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{helper.name}</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {helper.availabilityText}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {helper.year} • {helper.department}
            </p>

            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{helper.rating}</span>
                <span className="text-slate-400 font-normal">({helper.reviewCount} peer reviews)</span>
              </div>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {helper.completedSessions} completed sessions
              </span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          "{helper.bio}"
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {helper.badges.map((badge, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border border-brand-100 dark:border-brand-900/40"
            >
              <Award className="w-3 h-3 text-brand-500" />
              {badge}
            </span>
          ))}
        </div>

        {/* Subjects & Topics */}
        <div className="mt-5 space-y-3">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Subjects
            </h4>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {helper.subjects.map((sub, idx) => (
                <span
                  key={idx}
                  className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/50"
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Topics Explaining
            </h4>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {helper.topics.map((top, idx) => (
                <span
                  key={idx}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {top}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Preferences Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 block">Session Format</span>
            <div className="flex items-center gap-1.5 mt-1 text-xs font-medium text-slate-800 dark:text-slate-200">
              {helper.preferredFormat === 'in_person' ? (
                <>
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  <span>In-Person Library / Lab</span>
                </>
              ) : helper.preferredFormat === 'online' ? (
                <>
                  <Video className="w-3.5 h-3.5 text-brand-500" />
                  <span>Online Video & Screen Share</span>
                </>
              ) : (
                <>
                  <Video className="w-3.5 h-3.5 text-brand-500" />
                  <span>Both Online & In-Person</span>
                </>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 block">Languages Spoken</span>
            <div className="flex items-center gap-1.5 mt-1 text-xs font-medium text-slate-800 dark:text-slate-200">
              <Languages className="w-3.5 h-3.5 text-slate-400" />
              <span>{helper.languages.join(', ')}</span>
            </div>
          </div>
        </div>

        {/* Available slots preview */}
        <div className="mt-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Typical Available Slots
            </span>
            <span className="text-[11px] text-slate-400">Mon - Fri</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {helper.availableSlots.map((slot, idx) => (
              <span
                key={idx}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {slot}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onRequestBooking(helper.id);
            }}
            className="flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-brand-600 dark:bg-brand-600 dark:hover:bg-brand-500 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Help Session
          </button>
        </div>
      </div>
    </div>
  );
};
