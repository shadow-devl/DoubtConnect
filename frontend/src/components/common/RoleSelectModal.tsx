import React, { useState, useEffect } from 'react';
import { GraduationCap, HandHeart, CheckCircle2, ArrowRight, X, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Role } from '@shared/types';

export const RoleSelectModal: React.FC = () => {
  const { roleModalOpen, setRoleModalOpen, currentRole, setRole, user } = useApp();
  const [selected, setSelected] = useState<Role>(currentRole);

  useEffect(() => {
    setSelected(currentRole);
  }, [currentRole, roleModalOpen]);

  if (!roleModalOpen) return null;

  const hasSavedRole = (() => {
    try {
      return !!localStorage.getItem('doubtconnect_role_v3');
    } catch {
      return false;
    }
  })();

  const handleConfirm = () => {
    setRole(selected);
    setRoleModalOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/70 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doubtconnect-role-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#1E2128] rounded-3xl shadow-2xl border border-[#E2E0D8] dark:border-[#262A33] overflow-hidden animate-scale-in">
        {/* Top Banner */}
        <div className="px-7 pt-7 pb-5 border-b border-[#E2E0D8] dark:border-[#262A33] bg-gradient-to-br from-[#6554D9]/8 via-white to-[#159C82]/8 dark:from-[#6554D9]/15 dark:via-[#1E2128] dark:to-[#159C82]/15">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#6554D9] to-[#159C82] text-white flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6554D9] dark:text-[#A5B4FC]">
                    DoubtConnect
                  </span>
                  <span className="text-[11px] text-[#9EA1AA]">•</span>
                  <span className="text-xs text-[#737783] dark:text-[#9EA1AA]">
                    Signed in as <strong className="text-[#262A33] dark:text-[#EFEEE9]">{user.name}</strong>
                  </span>
                </div>
                <h2
                  id="doubtconnect-role-modal-title"
                  className="text-xl font-bold text-[#1E2128] dark:text-[#F7F6F2] mt-0.5"
                >
                  Choose Your DoubtConnect Experience
                </h2>
                <p className="text-xs text-[#737783] dark:text-[#9EA1AA] mt-0.5">
                  Learn Together • Get Help • Share Knowledge
                </p>
              </div>
            </div>
            {hasSavedRole && (
              <button
                type="button"
                onClick={() => setRoleModalOpen(false)}
                aria-label="Close mode switcher"
                className="p-2 rounded-xl text-[#9EA1AA] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Role Cards */}
        <div className="p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Student Mode */}
          <button
            type="button"
            onClick={() => setSelected('student')}
            className={`group text-left p-5 rounded-2xl border-2 transition-all relative ${
              selected === 'student'
                ? 'border-[#6554D9] bg-[#6554D9]/[0.06] dark:bg-[#6554D9]/15 shadow-lg shadow-[#6554D9]/10'
                : 'border-[#E2E0D8] dark:border-[#262A33] hover:border-[#6554D9]/50 bg-[#F7F6F2]/50 dark:bg-[#16181D]/40'
            }`}
          >
            {selected === 'student' && (
              <CheckCircle2 className="w-5 h-5 text-[#6554D9] dark:text-[#A5B4FC] absolute top-4 right-4" />
            )}
            <div className="w-12 h-12 rounded-2xl bg-[#6554D9]/15 text-[#6554D9] dark:text-[#A5B4FC] flex items-center justify-center mb-4">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC] mb-2">
              Student Mode • Learner
            </div>
            <h3 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
              Get Academic Support
            </h3>
            <p className="text-xs text-[#575B66] dark:text-[#9EA1AA] mt-1.5 leading-relaxed">
              Ask structured doubts, discover available peer mentors, get instant AI study guidance, and attend live learning sessions.
            </p>
            <ul className="mt-3.5 space-y-1.5 text-xs text-[#575B66] dark:text-[#D1D5DB]">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6554D9]" />
                Ask a Doubt & track request progress
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6554D9]" />
                Find Mentors & join live sessions
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6554D9]" />
                AI Study Assistant & Learning Hub
              </li>
            </ul>
          </button>

          {/* Helper Mode */}
          <button
            type="button"
            onClick={() => setSelected('helper')}
            className={`group text-left p-5 rounded-2xl border-2 transition-all relative ${
              selected === 'helper'
                ? 'border-[#159C82] bg-[#159C82]/[0.06] dark:bg-[#159C82]/15 shadow-lg shadow-[#159C82]/10'
                : 'border-[#E2E0D8] dark:border-[#262A33] hover:border-[#159C82]/50 bg-[#F7F6F2]/50 dark:bg-[#16181D]/40'
            }`}
          >
            {selected === 'helper' && (
              <CheckCircle2 className="w-5 h-5 text-[#159C82] dark:text-[#34D399] absolute top-4 right-4" />
            )}
            <div className="w-12 h-12 rounded-2xl bg-[#159C82]/15 text-[#159C82] dark:text-[#34D399] flex items-center justify-center mb-4">
              <HandHeart className="w-6 h-6" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399] mb-2">
              Helper Mode • Peer Mentor
            </div>
            <h3 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
              Mentor & Share Knowledge
            </h3>
            <p className="text-xs text-[#575B66] dark:text-[#9EA1AA] mt-1.5 leading-relaxed">
              Review incoming student requests, organize weekly mentoring availability, conduct collaborative sessions, and curate Teaching Hub notes.
            </p>
            <ul className="mt-3.5 space-y-1.5 text-xs text-[#575B66] dark:text-[#D1D5DB]">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#159C82]" />
                Inspect request context & Accept/Decline
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#159C82]" />
                Conduct Session workspace & Teaching Hub
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#159C82]" />
                Manage Availability & track mentor impact
              </li>
            </ul>
          </button>
        </div>

        {/* Footer */}
        <div className="px-7 py-4 bg-[#F7F6F2] dark:bg-[#16181D]/60 border-t border-[#E2E0D8] dark:border-[#262A33] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#737783] dark:text-[#9EA1AA]">
            Switching modes updates your workspace without deleting your profile, sessions, or history.
          </p>
          <button
            type="button"
            onClick={handleConfirm}
            className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white shadow-md transition-all ${
              selected === 'helper'
                ? 'bg-[#159C82] hover:bg-[#10806A] shadow-[#159C82]/25'
                : 'bg-[#6554D9] hover:bg-[#5543CA] shadow-[#6554D9]/25'
            }`}
          >
            Continue in {selected === 'helper' ? 'Helper Mode' : 'Student Mode'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
