import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AvailabilityStatus, SessionFormat, WeeklyDaySlot } from '@shared/types';
import { Calendar, Clock, Plus, Save, BookOpen, X, Video, MapPin } from 'lucide-react';

export const AvailabilityView: React.FC = () => {
  const { user, updateMyAvailability, setCurrentView, showToast } = useApp();

  const [activeStatus, setActiveStatus] = useState<AvailabilityStatus>(user.availabilityStatus);
  const [preferredFormat, setPreferredFormat] = useState<SessionFormat>(user.preferredFormat);
  const [schedule, setSchedule] = useState<WeeklyDaySlot[]>(user.weeklySchedule);
  const [availableSlots, setAvailableSlots] = useState<string[]>(user.availableSlots);
  const [expertise, setExpertise] = useState<string[]>(user.expertise);

  const [newSubjectInput, setNewSubjectInput] = useState('');
  const [newSlotInput, setNewSlotInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleToggleDay = (id: string) => {
    setSchedule((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              enabled: !s.enabled,
              timeRange: !s.enabled && s.timeRange === '—' ? '4:00 PM – 8:00 PM' : s.timeRange,
            }
          : s
      )
    );
  };

  const handleTimeChange = (id: string, timeRange: string) => {
    setSchedule((prev) => prev.map((s) => (s.id === id ? { ...s, timeRange } : s)));
  };

  const handleAddExpertise = () => {
    const val = newSubjectInput.trim();
    if (!val) return;
    if (expertise.includes(val)) {
      showToast('Topic already listed.', 'warning');
      return;
    }
    setExpertise((prev) => [...prev, val]);
    setNewSubjectInput('');
  };

  const handleAddSlot = () => {
    const val = newSlotInput.trim();
    if (!val) return;
    if (availableSlots.includes(val)) {
      showToast('Time slot already listed.', 'warning');
      return;
    }
    setAvailableSlots((prev) => [...prev, val]);
    setNewSlotInput('');
  };

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    const ok = await updateMyAvailability({
      availabilityStatus: activeStatus,
      preferredFormat,
      expertise,
      availableSlots,
      weeklySchedule: schedule,
    });
    setIsSaving(false);
    if (ok) {
      setCurrentView('helper-dashboard');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#20232B] dark:text-[#F2F3F5]">
            Manage Availability
          </h1>
          <p className="text-xs sm:text-sm text-[#737783] dark:text-[#9CA3AF] mt-1">
            Set your live availability, weekly hours, assistance format, and expertise. Updates sync with Find Mentors.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#159C82] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#11826C] disabled:opacity-50 transition-colors self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving...' : 'Save Availability'}</span>
        </button>
      </div>

      {/* Live Status Selection */}
      <div className="space-y-3">
        <span className="text-xs font-bold text-[#737783] uppercase tracking-wider block">
          Current Status
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              status: 'available' as AvailabilityStatus,
              label: 'Available Now',
              desc: 'Open to new requests and live peer sessions.',
              dot: 'bg-[#159C82]',
              activeBorder: 'border-[#159C82] bg-[#EBF9F6] dark:bg-[#0B5346]/40',
            },
            {
              status: 'busy' as AvailabilityStatus,
              label: 'In a Session',
              desc: 'Currently helping a peer. Students can request later slots.',
              dot: 'bg-[#D99A35]',
              activeBorder: 'border-[#D99A35] bg-[#FDF5E6] dark:bg-[#3B2508]/40',
            },
            {
              status: 'offline' as AvailabilityStatus,
              label: 'Offline',
              desc: 'Unavailable for immediate help right now.',
              dot: 'bg-[#9EA1AA]',
              activeBorder: 'border-[#737783] bg-[#EFEEE9] dark:bg-[#262A33]',
            },
          ].map((opt) => (
            <button
              type="button"
              key={opt.status}
              onClick={() => setActiveStatus(opt.status)}
              className={`text-left rounded-2xl p-4 border-2 transition-colors ${
                activeStatus === opt.status
                  ? opt.activeBorder
                  : 'border-[#E2E0D8] bg-white dark:border-[#2E323D] dark:bg-[#1E2128]'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-xs text-[#20232B] dark:text-[#F2F3F5]">
                <span className={`h-2.5 w-2.5 rounded-full ${opt.dot}`} />
                <span>{opt.label}</span>
              </div>
              <p className="text-[11px] text-[#575B66] dark:text-[#9CA3AF] mt-1.5">
                {opt.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Preferred Assistance Format */}
      <div className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-3">
        <h3 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
          Preferred Assistance Format
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          {[
            { id: 'online' as SessionFormat, label: 'Online Workspace', icon: Video },
            { id: 'in_person' as SessionFormat, label: 'In-Person (Library / Lab)', icon: MapPin },
            { id: 'both' as SessionFormat, label: 'Both Online & In-Person', icon: Calendar },
          ].map((fmt) => {
            const Icon = fmt.icon;
            return (
              <button
                type="button"
                key={fmt.id}
                onClick={() => setPreferredFormat(fmt.id)}
                className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 font-bold transition-colors ${
                  preferredFormat === fmt.id
                    ? 'border-[#159C82] bg-[#EBF9F6] text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]'
                    : 'border-[#E2E0D8] text-[#575B66] dark:border-[#2E323D] dark:text-[#9CA3AF]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{fmt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-[#EFEEE9] dark:border-[#2E323D]">
          <Calendar className="w-4 h-4 text-[#159C82]" />
          <h3 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">Weekly Schedule</h3>
        </div>

        <div className="space-y-2">
          {schedule.map((item) => (
            <div
              key={item.id}
              className={`flex items-center justify-between p-3 rounded-xl border ${
                item.enabled
                  ? 'border-[#E2E0D8] bg-[#F7F6F2] dark:border-[#2E323D] dark:bg-[#262A33]'
                  : 'border-[#EFEEE9] bg-transparent opacity-60 dark:border-[#2E323D]'
              }`}
            >
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.enabled}
                  onChange={() => handleToggleDay(item.id)}
                  className="h-4 w-4 rounded border-[#E2E0D8] text-[#159C82] focus:ring-[#159C82]"
                />
                <span className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] w-10">
                  {item.day}
                </span>
              </label>

              {item.enabled ? (
                <select
                  value={item.timeRange}
                  onChange={(e) => handleTimeChange(item.id, e.target.value)}
                  className="rounded-lg border border-[#E2E0D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#20232B] dark:border-[#2E323D] dark:bg-[#1E2128] dark:text-[#F2F3F5]"
                >
                  <option value="10:00 AM – 2:00 PM">10:00 AM – 2:00 PM</option>
                  <option value="2:00 PM – 6:00 PM">2:00 PM – 6:00 PM</option>
                  <option value="4:00 PM – 7:00 PM">4:00 PM – 7:00 PM</option>
                  <option value="4:00 PM – 8:00 PM">4:00 PM – 8:00 PM</option>
                  <option value="7:00 PM – 10:00 PM">7:00 PM – 10:00 PM</option>
                </select>
              ) : (
                <span className="text-xs text-[#737783]">Unavailable</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bookable Time Slots & Subject Expertise */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Bookable Time Slots */}
        <div className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#6554D9]" />
            <h3 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
              Available Time Slots
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {availableSlots.map((slot) => (
              <span
                key={slot}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFEEE9] px-2.5 py-1 text-xs font-semibold text-[#20232B] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              >
                <span>{slot}</span>
                <button
                  type="button"
                  onClick={() => setAvailableSlots((prev) => prev.filter((s) => s !== slot))}
                  className="text-[#737783] hover:text-[#D85D62]"
                  aria-label={`Remove ${slot}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={newSlotInput}
              onChange={(e) => setNewSlotInput(e.target.value)}
              placeholder="e.g., 9:00 PM"
              className="flex-1 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
            />
            <button
              type="button"
              onClick={handleAddSlot}
              className="rounded-xl bg-[#6554D9] px-3 py-1.5 text-xs font-bold text-white"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Topic Expertise */}
        <div className="rounded-2xl border border-[#E2E0D8] bg-white p-5 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#159C82]" />
            <h3 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
              Topic Expertise
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {expertise.map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBF9F6] px-2.5 py-1 text-xs font-semibold text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]"
              >
                <span>{topic}</span>
                <button
                  type="button"
                  onClick={() => setExpertise((prev) => prev.filter((t) => t !== topic))}
                  className="hover:text-[#D85D62]"
                  aria-label={`Remove ${topic}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={newSubjectInput}
              onChange={(e) => setNewSubjectInput(e.target.value)}
              placeholder="Add topic (e.g., Dynamic Programming)"
              className="flex-1 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
            />
            <button
              type="button"
              onClick={handleAddExpertise}
              className="rounded-xl bg-[#159C82] px-3 py-1.5 text-xs font-bold text-white"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
