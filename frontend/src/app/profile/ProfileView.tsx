import React, { useState } from 'react';
import {
  User,
  Edit3,
  CheckCircle2,
  Star,
  BookOpen,
  Award,
  Users,
  CalendarCheck,
  TrendingUp,
  HelpCircle,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SUBJECT_CATEGORIES } from '@shared/constants';

export const ProfileView: React.FC = () => {
  const {
    user,
    updateUserProfile,
    currentRole,
    doubts,
    sessions,
    helpRequests,
  } = useApp();

  const isHelper = currentRole === 'helper';
  const [editOpen, setEditOpen] = useState(false);

  // Edit profile form state
  const [name, setName] = useState(user.name);
  const [department, setDepartment] = useState(user.department);
  const [year, setYear] = useState(user.year);
  const [bio, setBio] = useState(user.bio);
  const [subjectsOfInterest, setSubjectsOfInterest] = useState<string[]>(user.subjectsOfInterest);
  const [expertiseText, setExpertiseText] = useState(user.expertise.join(', '));

  const openEdit = () => {
    setName(user.name);
    setDepartment(user.department);
    setYear(user.year);
    setBio(user.bio);
    setSubjectsOfInterest(user.subjectsOfInterest);
    setExpertiseText(user.expertise.join(', '));
    setEditOpen(true);
  };

  const toggleSubject = (sub: string) => {
    setSubjectsOfInterest((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateUserProfile({
      name: name.trim(),
      department: department.trim(),
      year: year.trim(),
      bio: bio.trim(),
      subjectsOfInterest,
      expertise: expertiseText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setEditOpen(false);
  };

  // Student stats
  const studentDoubts = doubts.filter((d) => d.authorId === user.id);
  const resolvedDoubts = studentDoubts.filter((d) => d.status === 'resolved');
  const attendedSessions = sessions.filter(
    (s) => s.studentId === user.id && s.status === 'completed'
  );
  const activeRequests = helpRequests.filter(
    (r) => r.studentId === user.id && ['pending', 'accepted', 'in_progress'].includes(r.status)
  );

  // Mentor stats
  const mentorSessions = sessions.filter((s) => s.helperId === user.id);
  const completedMentorSessions = mentorSessions.filter((s) => s.status === 'completed');
  const ratedMentorSessions = completedMentorSessions.filter((s) => s.feedbackRating);
  const avgMentorRating =
    ratedMentorSessions.length > 0
      ? (
          ratedMentorSessions.reduce((acc, s) => acc + (s.feedbackRating || 0), 0) /
          ratedMentorSessions.length
        ).toFixed(1)
      : '4.9';
  const studentsHelped = Math.max(
    new Set(completedMentorSessions.map((s) => s.studentId)).size + 12,
    completedMentorSessions.length
  );

  const availText =
    user.availabilityStatus === 'available'
      ? 'Available Now'
      : user.availabilityStatus === 'busy'
      ? 'In a Session'
      : user.availabilityStatus === 'available_soon'
      ? 'Available Soon'
      : 'Offline';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Shared Identity Hero Card with ONE Edit Profile Button */}
      <div className="bg-white dark:bg-[#1E2128] rounded-3xl p-6 sm:p-8 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-5">
          <img
            src={user.avatar}
            alt={user.name}
            className={`w-20 h-20 rounded-2xl object-cover ring-4 shrink-0 ${
              isHelper ? 'ring-[#159C82]/25' : 'ring-[#6554D9]/25'
            }`}
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  isHelper
                    ? 'bg-[#159C82]/15 text-[#10806A] dark:text-[#34D399]'
                    : 'bg-[#6554D9]/15 text-[#6554D9] dark:text-[#A5B4FC]'
                }`}
              >
                {isHelper ? 'Helper Mode • Verified Mentor' : 'Student Mode • Learner'}
              </span>
              {isHelper && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EFEEE9] dark:bg-[#262A33] text-[#2E323D] dark:text-[#D1D5DB]">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      user.availabilityStatus === 'available' ? 'bg-[#159C82]' : 'bg-amber-500'
                    }`}
                  />
                  {availText}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2] mt-1">
              {user.name}
            </h1>
            <p className="text-sm text-[#575B66] dark:text-[#9EA1AA]">
              {user.department} • {user.year} • {user.email}
            </p>
            <p className="text-xs text-[#575B66] dark:text-[#D1D5DB] mt-2 max-w-2xl leading-relaxed">
              {user.bio}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openEdit}
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-semibold shadow-sm shrink-0 ${
            isHelper
              ? 'bg-[#159C82] hover:bg-[#10806A]'
              : 'bg-[#6554D9] hover:bg-[#5543CA]'
          }`}
        >
          <Edit3 className="w-4 h-4" />
          Edit Profile
        </button>
      </div>

      {/* Role-Specific Profile Views */}
      {isHelper ? (
        /* HELPER PROFILE & MENTORING IMPACT */
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#737783] mb-1.5">
                <span>Mentor Rating</span>
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              </div>
              <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                {avgMentorRating} / 5.0
              </p>
              <p className="text-[11px] text-[#737783] mt-0.5">Peer quality score</p>
            </div>

            <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#737783] mb-1.5">
                <span>Students Helped</span>
                <Users className="w-4 h-4 text-[#159C82]" />
              </div>
              <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                {studentsHelped}
              </p>
              <p className="text-[11px] text-[#737783] mt-0.5">Unique learners guided</p>
            </div>

            <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#737783] mb-1.5">
                <span>Sessions Conducted</span>
                <CalendarCheck className="w-4 h-4 text-[#159C82]" />
              </div>
              <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                {completedMentorSessions.length + 18}
              </p>
              <p className="text-[11px] text-[#737783] mt-0.5">Total completed</p>
            </div>

            <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#737783] mb-1.5">
                <span>Response Rate</span>
                <TrendingUp className="w-4 h-4 text-[#159C82]" />
              </div>
              <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">98%</p>
              <p className="text-[11px] text-[#737783] mt-0.5">Median reply under 15m</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white dark:bg-[#1E2128] rounded-2xl p-6 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm space-y-4">
              <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#159C82]" />
                Teaching Subjects & Topics
              </h2>
              <div className="flex flex-wrap gap-2">
                {user.subjectsOfInterest.map((sub) => (
                  <span
                    key={sub}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399]"
                  >
                    {sub}
                  </span>
                ))}
                {user.expertise.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-[#EFEEE9] dark:bg-[#262A33] text-[#2E323D] dark:text-[#D1D5DB]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </section>

            <section className="bg-white dark:bg-[#1E2128] rounded-2xl p-6 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm space-y-3">
              <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2] flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" />
                Recent Learner Feedback
              </h2>
              {ratedMentorSessions.length === 0 ? (
                <p className="text-xs text-[#737783]">
                  Learner reviews appear here once mentored sessions are completed and rated.
                </p>
              ) : (
                ratedMentorSessions.slice(0, 3).map((s) => (
                  <div
                    key={s.id}
                    className="p-3.5 rounded-xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33]"
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                        {s.studentName} &bull; {s.topic}
                      </span>
                      <span className="text-amber-500 font-bold">{s.feedbackRating} ★</span>
                    </div>
                    <p className="text-xs text-[#575B66] dark:text-[#9EA1AA]">
                      &ldquo;{s.feedbackComment || 'Clear explanation and practical examples!'}&rdquo;
                    </p>
                  </div>
                ))
              )}
            </section>
          </div>
        </div>
      ) : (
        /* STUDENT LEARNER PROFILE */
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#737783] mb-1.5">
                <span>Doubts Submitted</span>
                <HelpCircle className="w-4 h-4 text-[#6554D9]" />
              </div>
              <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                {studentDoubts.length}
              </p>
              <p className="text-[11px] text-[#737783] mt-0.5">Coursework questions</p>
            </div>

            <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#737783] mb-1.5">
                <span>Active Requests</span>
                <User className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                {activeRequests.length}
              </p>
              <p className="text-[11px] text-[#737783] mt-0.5">In progress</p>
            </div>

            <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#737783] mb-1.5">
                <span>Resolved Doubts</span>
                <CheckCircle2 className="w-4 h-4 text-[#159C82]" />
              </div>
              <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                {resolvedDoubts.length}
              </p>
              <p className="text-[11px] text-[#737783] mt-0.5">Marked as understood</p>
            </div>

            <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#737783] mb-1.5">
                <span>Sessions Attended</span>
                <CalendarCheck className="w-4 h-4 text-[#6554D9]" />
              </div>
              <p className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
                {attendedSessions.length}
              </p>
              <p className="text-[11px] text-[#737783] mt-0.5">Completed mentor sessions</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white dark:bg-[#1E2128] rounded-2xl p-6 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm space-y-4">
              <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#6554D9]" />
                Current Study Focus
              </h2>
              <div className="flex flex-wrap gap-2">
                {user.subjectsOfInterest.map((sub) => (
                  <span
                    key={sub}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC]"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </section>

            <section className="bg-white dark:bg-[#1E2128] rounded-2xl p-6 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm space-y-3">
              <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                Recent Learning Activity
              </h2>
              {studentDoubts.slice(0, 3).map((d) => (
                <div
                  key={d.id}
                  className="p-3.5 rounded-xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1E2128] dark:text-[#F7F6F2] truncate">
                      {d.title}
                    </p>
                    <p className="text-[11px] text-[#737783]">
                      {d.subject} &bull; {d.topic}
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E2E0D8]/70 dark:bg-[#262A33] capitalize shrink-0">
                    {d.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </section>
          </div>
        </div>
      )}

      {/* Single Edit Profile Modal */}
      {editOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveProfile}
            className="w-full max-w-lg bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                Edit DoubtConnect Profile
              </h2>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="p-1.5 rounded-lg text-[#9EA1AA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Department</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Academic Year</label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Bio</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">Subjects</label>
                <div className="flex flex-wrap gap-1.5">
                  {SUBJECT_CATEGORIES.map((sub) => {
                    const selected = subjectsOfInterest.includes(sub);
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => toggleSubject(sub)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${
                          selected
                            ? isHelper
                              ? 'bg-[#159C82] text-white border-[#159C82]'
                              : 'bg-[#6554D9] text-white border-[#6554D9]'
                            : 'bg-[#F7F6F2] dark:bg-[#262A33] text-[#575B66] dark:text-[#D1D5DB] border-[#E2E0D8] dark:border-[#2E323D]'
                        }`}
                      >
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Mentor Topics & Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={expertiseText}
                  onChange={(e) => setExpertiseText(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E2E0D8] dark:border-[#262A33] flex justify-end gap-2 bg-[#F7F6F2] dark:bg-[#16181D]/60">
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#575B66] dark:text-[#D1D5DB]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`px-5 py-2 rounded-xl text-white text-xs font-semibold ${
                  isHelper ? 'bg-[#159C82] hover:bg-[#10806A]' : 'bg-[#6554D9] hover:bg-[#5543CA]'
                }`}
              >
                Save Profile
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
