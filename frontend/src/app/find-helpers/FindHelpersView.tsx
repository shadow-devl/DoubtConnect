import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Star,
  Clock,
  Users,
  Video,
  MapPin,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
  Bot,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SUBJECT_CATEGORIES } from '@shared/constants';
import { HelperProfileModal } from '../../components/helpers/HelperProfileModal';
import { BookingModal } from '../../components/sessions/BookingModal';

export const FindHelpersView: React.FC = () => {
  const { helpers, globalSearchQuery, setCurrentView, user, settings } = useApp();

  const [searchTerm, setSearchTerm] = useState(globalSearchQuery);
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('all');
  const [ratingFilter, setRatingFilter] = useState<string>('all');

  const [profileModalHelperId, setProfileModalHelperId] = useState<string | null>(null);
  const [bookingState, setBookingState] = useState<{ helperId: string; slot?: string } | null>(null);

  useEffect(() => {
    if (globalSearchQuery) {
      setSearchTerm(globalSearchQuery);
    }
  }, [globalSearchQuery]);

  const visibleHelpers = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return helpers.filter((h) => {
      if (h.isCurrentUser && !settings.showAvailabilityPublicly) return false;
      if (selectedSubject !== 'All' && !h.subjects.includes(selectedSubject)) return false;

      if (availabilityFilter === 'available' && h.availabilityStatus !== 'available') return false;
      if (
        availabilityFilter === 'available_or_soon' &&
        !['available', 'available_soon'].includes(h.availabilityStatus)
      ) {
        return false;
      }

      if (ratingFilter === '4.5' && h.rating < 4.5) return false;
      if (ratingFilter === '4.8' && h.rating < 4.8) return false;

      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.department.toLowerCase().includes(q) ||
        h.subjects.some((s) => s.toLowerCase().includes(q)) ||
        h.topics.some((t) => t.toLowerCase().includes(q)) ||
        h.bio.toLowerCase().includes(q)
      );
    });
  }, [helpers, searchTerm, selectedSubject, availabilityFilter, ratingFilter, settings.showAvailabilityPublicly]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSubject('All');
    setAvailabilityFilter('all');
    setRatingFilter('all');
  };

  const getAvailabilityPill = (status: string, text: string) => {
    switch (status) {
      case 'available':
        return {
          bg: 'bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399] border-[#159C82]/25',
          dot: 'bg-[#159C82]',
          label: text || 'Available now',
        };
      case 'available_soon':
        return {
          bg: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
          dot: 'bg-amber-500',
          label: text || 'Available soon',
        };
      case 'busy':
        return {
          bg: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
          dot: 'bg-amber-500',
          label: text || 'In a session',
        };
      default:
        return {
          bg: 'bg-[#E2E0D8]/70 text-[#575B66] dark:bg-[#262A33] dark:text-[#9EA1AA] border-[#CECBC0] dark:border-[#2E323D]',
          dot: 'bg-[#9EA1AA]',
          label: text || 'Offline',
        };
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-6 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC] mb-2">
            <Users className="w-3.5 h-3.5" />
            Peer Mentor Directory
          </div>
          <h1 className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
            Find Mentors
          </h1>
          <p className="text-sm text-[#575B66] dark:text-[#9EA1AA] mt-1">
            Browse verified peer mentors by subject, live availability, and student rating.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-[#737783] dark:text-[#9EA1AA]">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EFEEE9] dark:bg-[#262A33]">
            <span className="w-2 h-2 rounded-full bg-[#159C82]" />
            {helpers.filter((h) => h.availabilityStatus === 'available').length} mentors available now
          </span>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-4 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#9EA1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name, topic, or dept..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
            />
          </div>

          <div className="relative">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              aria-label="Filter by subject"
              className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
            >
              <option value="All">All Subjects</option>
              {SUBJECT_CATEGORIES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              aria-label="Filter by availability"
              className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
            >
              <option value="all">Any Availability</option>
              <option value="available">Available Now</option>
              <option value="available_or_soon">Available Now or Soon</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#9EA1AA] shrink-0 hidden sm:block" />
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              aria-label="Filter by minimum rating"
              className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
            >
              <option value="all">All Ratings</option>
              <option value="4.5">Rating 4.5+</option>
              <option value="4.8">Rating 4.8+</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {visibleHelpers.length === 0 ? (
        <div className="bg-white dark:bg-[#1E2128] rounded-2xl border border-dashed border-[#CECBC0] dark:border-[#2E323D] p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#6554D9]/10 text-[#6554D9] flex items-center justify-center mx-auto">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1E2128] dark:text-[#F7F6F2]">
              No matching mentors found
            </h3>
            <p className="text-sm text-[#575B66] dark:text-[#9EA1AA] mt-1 max-w-md mx-auto">
              Try widening your subject, availability, or rating filters—or get instant help right away.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6554D9] hover:bg-[#5543CA] text-white text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear Filters & Show All
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('ai-helper')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#CECBC0] dark:border-[#2E323D] text-xs font-semibold text-[#2E323D] dark:text-[#EFEEE9] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
            >
              <Bot className="w-3.5 h-3.5 text-[#6554D9]" />
              Ask AI Study Assistant
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('ask-doubt')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#CECBC0] dark:border-[#2E323D] text-xs font-semibold text-[#2E323D] dark:text-[#EFEEE9] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#159C82]" />
              Post to Peer Queue
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibleHelpers.map((helper) => {
            const avail = getAvailabilityPill(helper.availabilityStatus, helper.availabilityText);
            const isOwnListing = helper.id === user.id || helper.isCurrentUser;

            return (
              <article
                key={helper.id}
                className="bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] p-5 shadow-sm hover:border-[#6554D9]/45 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  {/* Mentor Identity + Availability */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={helper.avatar}
                        alt={helper.name}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-[#E2E0D8] dark:ring-[#2E323D] shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-sm font-bold text-[#1E2128] dark:text-[#F7F6F2] truncate">
                            {helper.name}
                          </h3>
                          {helper.badges.length > 0 && (
                            <CheckCircle2
                              className="w-4 h-4 text-[#159C82] shrink-0"
                              aria-label="Verified Mentor"
                            />
                          )}
                        </div>
                        <p className="text-xs text-[#737783] dark:text-[#9EA1AA] truncate">
                          {helper.department} • {helper.year}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0 ${avail.bg}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${avail.dot}`} />
                      {avail.label}
                    </span>
                  </div>

                  {/* Rating + Sessions + Format */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#575B66] dark:text-[#D1D5DB]">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1E2128] dark:text-[#F7F6F2]">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {helper.rating.toFixed(1)}
                      <span className="font-normal text-[#737783]">
                        ({helper.reviewCount} reviews)
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#737783]">
                      <Clock className="w-3.5 h-3.5" />
                      {helper.completedSessions} sessions
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#737783]">
                      {helper.preferredFormat === 'in_person' ? (
                        <MapPin className="w-3.5 h-3.5" />
                      ) : (
                        <Video className="w-3.5 h-3.5" />
                      )}
                      {helper.preferredFormat === 'both'
                        ? 'Online & In-Person'
                        : helper.preferredFormat === 'online'
                        ? 'Online'
                        : 'In-Person'}
                    </span>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-[#575B66] dark:text-[#9EA1AA] line-clamp-2 leading-relaxed">
                    {helper.bio}
                  </p>

                  {/* Subject & Topic Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {helper.subjects.slice(0, 2).map((sub) => (
                      <span
                        key={sub}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC]"
                      >
                        {sub}
                      </span>
                    ))}
                    {helper.topics.slice(0, 2).map((top) => (
                      <span
                        key={top}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#EFEEE9] dark:bg-[#262A33] text-[#2E323D] dark:text-[#D1D5DB]"
                      >
                        {top}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Single Primary Card Action: View Profile (Request Help opens from inside Mentor Profile) */}
                <div className="pt-3 border-t border-[#EFEEE9] dark:border-[#262A33] flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#737783] dark:text-[#9EA1AA] truncate">
                    {isOwnListing
                      ? 'Your public mentor listing'
                      : `${helper.availableSlots.length} upcoming slot${
                          helper.availableSlots.length === 1 ? '' : 's'
                        }`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setProfileModalHelperId(helper.id)}
                    className="px-4 py-2 rounded-xl bg-[#6554D9] hover:bg-[#5543CA] text-white text-xs font-semibold transition-colors shrink-0"
                  >
                    View Profile
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Mentor Profile Modal */}
      {profileModalHelperId && (
        <HelperProfileModal
          helperId={profileModalHelperId}
          onClose={() => setProfileModalHelperId(null)}
          onRequestBooking={(id, slot) => {
            setProfileModalHelperId(null);
            setBookingState({ helperId: id, slot });
          }}
        />
      )}

      {/* Booking Request Modal (triggered only from Mentor Profile) */}
      {bookingState && (
        <BookingModal
          helperId={bookingState.helperId}
          defaultSlot={bookingState.slot}
          onClose={() => setBookingState(null)}
        />
      )}
    </div>
  );
};
