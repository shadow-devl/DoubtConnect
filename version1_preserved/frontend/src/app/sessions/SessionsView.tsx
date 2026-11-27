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
  Plus,
  AlertCircle,
  Filter,
} from 'lucide-react';
import { BookingModal } from '../../components/sessions/BookingModal';

export const SessionsView: React.FC = () => {
  const { sessions, updateSessionStatus, currentRole, helpers } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'accepted' | 'completed'>('all');
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Relevant sessions based on role
  const roleFilteredSessions = sessions.filter((s) => {
    if (currentRole === 'helper') {
      // Rohan Mehta's perspective
      return s.helperId === 'helper_rohan_mehta';
    }
    // Aarav Patel's perspective
    return s.studentId === 'usr_student_aarav';
  });

  const displaySessions = roleFilteredSessions.filter((s) => {
    if (activeTab === 'all') return true;
    return s.status === activeTab;
  });

  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case 'accepted':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Accepted
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-300 dark:border-amber-800">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Pending Confirmation
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-700">
            Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-300 dark:border-rose-800">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Peer-Help Sessions
            </h1>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              {currentRole === 'student' ? 'Student View (Aarav)' : 'Explainer View (Rohan)'}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
            Track scheduled 1-on-1 peer explanations, view upcoming timings, and join live rooms.
          </p>
        </div>

        <button
          onClick={() => setShowBookingModal(true)}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Book a Session</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800">
        {(['all', 'pending', 'accepted', 'completed'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === tab
                ? 'border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-300'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            {tab} ({roleFilteredSessions.filter((s) => tab === 'all' || s.status === tab).length})
          </button>
        ))}
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        {displaySessions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-800">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
              No sessions in this category.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Find an available helper on the Find Helpers page or request a booking slot.
            </p>
          </div>
        ) : (
          displaySessions.map((session, idx) => (
            <div
              key={session.id}
              style={{ animationDelay: `${Math.min(idx, 8) * 60}ms` }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-brand-500/40 transition-all dark:border-slate-800 dark:bg-slate-900 space-y-4 animate-slideUp"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <img
                    src={currentRole === 'helper' ? session.studentAvatar : session.helperAvatar}
                    alt={currentRole === 'helper' ? session.studentName : session.helperName}
                    className="h-12 w-12 rounded-xl object-cover ring-2 ring-brand-500/20 transition-transform hover:scale-105"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {currentRole === 'helper'
                          ? `Session with Student ${session.studentName}`
                          : `Session with Peer Explainer ${session.helperName}`}
                      </h3>
                      {getStatusBadge(session.status)}
                    </div>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                      Subject: <strong className="text-slate-800 dark:text-slate-200">{session.subject}</strong> • Topic: {session.topic}
                    </p>
                  </div>
                </div>

                {/* Date & Time pill */}
                <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/80 p-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200">
                  <div className="flex items-center gap-1.5 font-bold text-brand-700 dark:text-brand-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatSessionDate(session.date)}</span>
                  </div>
                  <span className="text-slate-400">•</span>
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>{session.timeSlot} ({session.durationMinutes}m)</span>
                  </div>
                </div>
              </div>

              {/* Description / topic notes */}
              {session.description && (
                <p className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <strong>Notes:</strong> {session.description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs">
                  {session.format === 'online' ? (
                    <span className="flex items-center gap-1 font-semibold text-brand-700 dark:text-brand-400">
                      <Video className="w-3.5 h-3.5" />
                      Online Video Call
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                      <MapPin className="w-3.5 h-3.5" />
                      In-Person (Central Library)
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {/* Helper-specific actions for pending sessions */}
                  {currentRole === 'helper' && session.status === 'pending' && (
                    <>
                      <button
                        onClick={() => updateSessionStatus(session.id, 'accepted')}
                        className="flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Accept Booking
                      </button>
                      <button
                        onClick={() => updateSessionStatus(session.id, 'declined')}
                        className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                      >
                        Decline
                      </button>
                    </>
                  )}

                  {session.status === 'accepted' && (
                    <a
                      href={session.locationOrLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors"
                    >
                      <Video className="w-3.5 h-3.5" />
                      Join Session Room
                    </a>
                  )}

                  {session.status === 'accepted' && (
                    <button
                      onClick={() => updateSessionStatus(session.id, 'completed')}
                      className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showBookingModal && (
        <BookingModal
          helperId={helpers[0]?.id}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </div>
  );
};
