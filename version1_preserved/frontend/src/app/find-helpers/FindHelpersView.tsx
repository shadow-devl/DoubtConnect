import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SUBJECT_CATEGORIES } from '@shared/constants';
import { Helper } from '@shared/types';
import {
  Search,
  Filter,
  Star,
  CheckCircle2,
  Clock,
  Video,
  MapPin,
  Calendar,
  Sparkles,
  ArrowUpDown,
  RotateCcw,
} from 'lucide-react';
import { HelperProfileModal } from '../../components/helpers/HelperProfileModal';
import { BookingModal } from '../../components/sessions/BookingModal';

export const FindHelpersView: React.FC = () => {
  const { helpers } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [formatFilter, setFormatFilter] = useState('Any');
  const [sortBy, setSortBy] = useState<'relevance' | 'rating' | 'sessions'>('relevance');

  // Modals
  const [profileModalHelperId, setProfileModalHelperId] = useState<string | null>(null);
  const [bookingModalHelperId, setBookingModalHelperId] = useState<string | null>(null);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSubject('All');
    setAvailabilityFilter('All');
    setFormatFilter('Any');
    setSortBy('relevance');
  };

  const filteredHelpers = helpers
    .filter((h) => {
      // Search
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.subjects.some((s) => s.toLowerCase().includes(q)) ||
        h.topics.some((t) => t.toLowerCase().includes(q)) ||
        h.bio.toLowerCase().includes(q);

      // Subject
      const matchesSubject =
        selectedSubject === 'All' || h.subjects.includes(selectedSubject);

      // Availability
      const matchesAvailability =
        availabilityFilter === 'All' ||
        (availabilityFilter === 'Available' && h.availabilityStatus === 'available') ||
        (availabilityFilter === 'Available Soon' && (h.availabilityStatus === 'available' || h.availabilityStatus === 'available_soon'));

      // Format
      const matchesFormat =
        formatFilter === 'Any' ||
        h.preferredFormat === 'both' ||
        h.preferredFormat === formatFilter;

      return matchesSearch && matchesSubject && matchesAvailability && matchesFormat;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'sessions') return b.completedSessions - a.completedSessions;
      return 0; // relevance
    });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Find Peer Helpers
          </h1>
          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            {filteredHelpers.length} Available
          </span>
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
          Search for students who can explain your concept or solve your coursework doubts. All profiles are demonstration records.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3 animate-fadeInUp">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by subject, topic or keyword (e.g. BST, Normalization, TCP)..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          />
        </div>

        {/* Filter Row */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
          {/* Subject Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold">Subject:</span>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {SUBJECT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Availability Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold">Availability:</span>
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available Now</option>
              <option value="Available Soon">Available Soon</option>
            </select>
          </div>

          {/* Format Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold">Format:</span>
            <select
              value={formatFilter}
              onChange={(e) => setFormatFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="Any">Any Format</option>
              <option value="online">Online Video</option>
              <option value="in_person">In-Person</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-1.5 sm:ml-auto">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-500 font-semibold">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="relevance">Relevance</option>
              <option value="rating">Highest Rated</option>
              <option value="sessions">Most Sessions</option>
            </select>
          </div>
        </div>
      </div>

      {/* Helper Grid (Screen 2 cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredHelpers.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-800">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
              No peer helpers found matching your criteria.
            </p>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Try broadening your subject filter or clearing your search keywords.
            </p>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All Filters
            </button>
          </div>
        ) : (
          filteredHelpers.map((helper, idx) => (
            <div
              key={helper.id}
              style={{ animationDelay: `${Math.min(idx, 8) * 60}ms` }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-brand-500/40 hover:shadow-md hover-lift dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between animate-slideUp"
            >
              <div>
                {/* Top: Avatar, Name, Rating & Availability */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={helper.avatar}
                      alt={helper.name}
                      className="h-12 w-12 rounded-xl object-cover ring-2 ring-brand-500/20 transition-transform hover:scale-105"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {helper.name}
                      </h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{helper.rating}</span>
                        </div>
                        <span className="text-slate-500 text-xs">({helper.reviewCount} demo reviews)</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      helper.availabilityStatus === 'available'
                        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        helper.availabilityStatus === 'available' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                      }`}
                    />
                    {helper.availabilityText}
                  </span>
                </div>

                {/* Subject & Topic Tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {helper.subjects.map((sub, idx) => (
                    <span
                      key={idx}
                      className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/40"
                    >
                      {sub}
                    </span>
                  ))}
                  {helper.topics.slice(0, 2).map((top, idx) => (
                    <span
                      key={idx}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {top}
                    </span>
                  ))}
                </div>

                {/* Bio snippet */}
                <p className="mt-3 text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  "{helper.bio}"
                </p>
              </div>

              {/* Action Buttons (View Profile & Request Help) */}
              <div className="mt-5 grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setProfileModalHelperId(helper.id)}
                  className="rounded-xl border border-slate-300 bg-white py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 hover:scale-[1.02] transition-all dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 text-center"
                >
                  View Profile
                </button>
                <button
                  onClick={() => setBookingModalHelperId(helper.id)}
                  className="rounded-xl bg-brand-600 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 hover:scale-[1.02] btn-shine transition-all text-center"
                >
                  Request Help
                </button>
              </div>
            </div>
          ))
        )}
      </div>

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

      {/* Booking Modal */}
      {bookingModalHelperId && (
        <BookingModal
          helperId={bookingModalHelperId}
          onClose={() => setBookingModalHelperId(null)}
        />
      )}
    </div>
  );
};
