import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Calendar as CalendarIcon,
  Clock,
  Video,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle,
} from 'lucide-react';

interface BookingModalProps {
  helperId: string | null;
  defaultSubject?: string;
  defaultTopic?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  helperId,
  defaultSubject = 'Data Structures',
  defaultTopic = 'Binary Search Tree',
  onClose,
}) => {
  const { helpers, bookSession, showToast } = useApp();

  const helper = helpers.find((h) => h.id === helperId) || helpers[0];

  const [selectedDay, setSelectedDay] = useState<number>(21);
  const [selectedSlot, setSelectedSlot] = useState<string>('8:00 PM');
  const [format, setFormat] = useState<'online' | 'in_person'>('online');
  const [duration, setDuration] = useState<number>(30);
  const [subject, setSubject] = useState<string>(helper?.subjects[0] || defaultSubject);
  const [topic, setTopic] = useState<string>(helper?.topics[0] || defaultTopic);
  const [description, setDescription] = useState<string>(
    'Discuss BST deletion case and clarify the replacement steps.'
  );

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      showToast('Please select a time slot', 'warning');
      return;
    }

    const dateStr = `2026-11-${selectedDay.toString().padStart(2, '0')}`;

    bookSession({
      helperId: helper.id,
      helperName: helper.name,
      helperAvatar: helper.avatar,
      subject,
      topic,
      date: dateStr,
      timeSlot: selectedSlot,
      durationMinutes: duration,
      format,
      locationOrLink:
        format === 'online' ? 'https://meet.doubtconnect.edu/live-peer-room' : 'Central Library Room 204',
      description,
    });

    onClose();
  };

  if (!helper) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 animate-scaleIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Book a Help Session with {helper.name}
          </h2>
          <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-3.5 h-3.5 fill-current" />
              {helper.rating} ({helper.reviewCount})
            </span>
            <span>•</span>
            <span>{helper.subjects.join(', ')}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Interactive Calendar */}
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-200">
                  Select Date
                </span>
                <span className="text-xs font-medium text-brand-600 dark:text-brand-400">
                  November 2026
                </span>
              </div>

              {/* Day header */}
              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-400 mb-2">
                <span>Su</span>
                <span>Mo</span>
                <span>Tu</span>
                <span>We</span>
                <span>Th</span>
                <span>Fr</span>
                <span>Sa</span>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1">
                {/* Offset for Nov 1, 2026 (Sunday) */}
                {daysInMonth.map((day) => {
                  const isSelected = day === selectedDay;
                  const isAvailableDay = day >= 21 && day <= 28;
                  return (
                    <button
                      type="button"
                      key={day}
                      disabled={!isAvailableDay}
                      onClick={() => setSelectedDay(day)}
                      className={`h-8 w-full rounded-lg text-xs font-medium transition-all ${
                        isSelected
                          ? 'bg-brand-500 text-white font-bold shadow-sm'
                          : isAvailableDay
                          ? 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                          : 'text-slate-300 dark:text-slate-700 cursor-not-allowed'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-[11px] text-slate-400 text-center">
                Selected: <strong className="text-slate-700 dark:text-slate-300">Nov {selectedDay}, 2026</strong>
              </p>
            </div>

            {/* Right: Available Slots & Format */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-900 dark:text-slate-200 block mb-2">
                  Available Time Slots
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {helper.availableSlots.map((slot) => {
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-all ${
                          isSelected
                            ? 'border-brand-500 bg-brand-500 text-white shadow-sm'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Format selection */}
              <div>
                <label className="text-xs font-semibold text-slate-900 dark:text-slate-200 block mb-1.5">
                  Session Format
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label
                    className={`flex items-center gap-2 cursor-pointer rounded-xl border p-2.5 text-xs font-medium transition-all ${
                      format === 'online'
                        ? 'border-brand-500 bg-brand-50 text-brand-900 dark:bg-brand-950/40 dark:text-brand-300'
                        : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="format"
                      checked={format === 'online'}
                      onChange={() => setFormat('online')}
                      className="text-brand-600 focus:ring-brand-500"
                    />
                    <Video className="w-3.5 h-3.5" />
                    <span>Online (Video)</span>
                  </label>

                  <label
                    className={`flex items-center gap-2 cursor-pointer rounded-xl border p-2.5 text-xs font-medium transition-all ${
                      format === 'in_person'
                        ? 'border-brand-500 bg-brand-50 text-brand-900 dark:bg-brand-950/40 dark:text-brand-300'
                        : 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="format"
                      checked={format === 'in_person'}
                      onChange={() => setFormat('in_person')}
                      className="text-brand-600 focus:ring-brand-500"
                    />
                    <MapPin className="w-3.5 h-3.5" />
                    <span>In-person</span>
                  </label>
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="text-xs font-semibold text-slate-900 dark:text-slate-200 block mb-1">
                  Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <option value={30}>30 minutes</option>
                  <option value={45}>45 minutes</option>
                  <option value={60}>60 minutes</option>
                </select>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-semibold text-slate-900 dark:text-slate-200 block mb-1">
              Short Description (Optional)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Discuss BST deletion case and clarify the steps"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            />
          </div>

          {/* Footer Submit */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-xs font-semibold text-white shadow-md shadow-brand-500/25 hover:bg-brand-600 dark:bg-brand-600 dark:hover:bg-brand-500 transition-colors"
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              Request Session
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
