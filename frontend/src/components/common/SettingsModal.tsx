import React from 'react';
import { X, Sun, Moon, Bell, Shield, Accessibility, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const {
    theme,
    toggleTheme,
    settings,
    updateSettings,
    user,
    currentRole,
    setCurrentView,
  } = useApp();

  if (!isOpen) return null;

  const isHelper = currentRole === 'helper';
  const accentRing = isHelper
    ? 'border-[#159C82] bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399]'
    : 'border-[#6554D9] bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC]';
  const toggleOn = isHelper ? 'bg-[#159C82]' : 'bg-[#6554D9]';

  const renderSwitch = (
    label: string,
    description: string,
    checked: boolean,
    onChange: (next: boolean) => void
  ) => (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-[#E2E0D8] dark:border-[#262A33] last:border-b-0">
      <div>
        <p className="text-sm font-medium text-[#1E2128] dark:text-[#F7F6F2]">{label}</p>
        <p className="text-xs text-[#737783] dark:text-[#9EA1AA]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
          checked ? toggleOn : 'bg-[#CECBC0] dark:bg-[#2E323D]'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform mt-0.5 ${
            checked ? 'translate-x-5 ml-0.5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doubtconnect-settings-title"
    >
      <div className="w-full max-w-xl bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between bg-[#F7F6F2] dark:bg-[#16181D]/50">
          <div>
            <h2
              id="doubtconnect-settings-title"
              className="text-lg font-bold text-[#1E2128] dark:text-[#F7F6F2]"
            >
              DoubtConnect Settings
            </h2>
            <p className="text-xs text-[#737783] dark:text-[#9EA1AA]">
              Manage appearance, notifications, account privacy, and accessibility
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-2 rounded-lg text-[#737783] hover:bg-[#E2E0D8]/70 dark:hover:bg-[#262A33] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* 1. Theme */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#737783] dark:text-[#9EA1AA] mb-3 flex items-center gap-2">
              {theme === 'dark' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              Theme Preference
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => theme === 'dark' && toggleTheme()}
                className={`p-3.5 rounded-xl border-2 text-left transition-all flex items-center justify-between ${
                  theme === 'light'
                    ? accentRing
                    : 'border-[#E2E0D8] dark:border-[#262A33] hover:border-[#CECBC0] dark:hover:border-[#2E323D]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#F7F6F2] border border-[#CECBC0] flex items-center justify-center text-amber-500">
                    <Sun className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E2128] dark:text-[#F7F6F2]">Light</p>
                    <p className="text-[11px] text-[#737783]">Warm paper canvas</p>
                  </div>
                </div>
                {theme === 'light' && <Check className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => theme === 'light' && toggleTheme()}
                className={`p-3.5 rounded-xl border-2 text-left transition-all flex items-center justify-between ${
                  theme === 'dark'
                    ? accentRing
                    : 'border-[#E2E0D8] dark:border-[#262A33] hover:border-[#CECBC0] dark:hover:border-[#2E323D]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#16181D] border border-[#2E323D] flex items-center justify-center text-indigo-400">
                    <Moon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E2128] dark:text-[#F7F6F2]">Dark</p>
                    <p className="text-[11px] text-[#737783]">Comfortable slate</p>
                  </div>
                </div>
                {theme === 'dark' && <Check className="w-4 h-4" />}
              </button>
            </div>
          </section>

          {/* 2. Notification Preferences */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#737783] dark:text-[#9EA1AA] mb-2 flex items-center gap-2">
              <Bell className="w-3.5 h-3.5" />
              Notification Preferences
            </h3>
            <div className="bg-[#F7F6F2] dark:bg-[#16181D]/60 rounded-xl px-4 border border-[#E2E0D8] dark:border-[#262A33]">
              {renderSwitch(
                'In-App Notifications',
                'Receive alerts for request updates, acceptances, and new replies',
                settings.notificationsEnabled,
                (val) => updateSettings({ notificationsEnabled: val })
              )}
              {renderSwitch(
                'Session Reminders',
                'Show reminders before scheduled 1-on-1 peer sessions begin',
                settings.sessionReminders,
                (val) => updateSettings({ sessionReminders: val })
              )}
              {renderSwitch(
                'Feedback & Rating Alerts',
                'Notify when learners rate or comment on your mentoring sessions',
                settings.feedbackAlerts,
                (val) => updateSettings({ feedbackAlerts: val })
              )}
            </div>
          </section>

          {/* 3. Account Preferences */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#737783] dark:text-[#9EA1AA] mb-2 flex items-center gap-2">
              <Shield className="w-3.5 h-3.5" />
              Account Preferences
            </h3>
            <div className="bg-[#F7F6F2] dark:bg-[#16181D]/60 rounded-xl px-4 border border-[#E2E0D8] dark:border-[#262A33]">
              {renderSwitch(
                'Show Mentor Profile in Find Mentors',
                'Allow learners to discover your peer mentor availability publicly',
                settings.showAvailabilityPublicly,
                (val) => updateSettings({ showAvailabilityPublicly: val })
              )}
              <div className="flex items-center justify-between gap-4 py-3 border-b border-[#E2E0D8] dark:border-[#262A33]">
                <div>
                  <p className="text-sm font-medium text-[#1E2128] dark:text-[#F7F6F2]">
                    Active Identity: {user.name}
                  </p>
                  <p className="text-xs text-[#737783] dark:text-[#9EA1AA]">
                    {user.email} • {user.department}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setCurrentView('profile');
                  }}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#CECBC0] dark:border-[#2E323D] hover:bg-[#E2E0D8]/60 dark:hover:bg-[#262A33] text-[#262A33] dark:text-[#EFEEE9] transition-colors"
                >
                  Open Profile
                </button>
              </div>
            </div>
          </section>

          {/* 4. Accessibility Preferences */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#737783] dark:text-[#9EA1AA] mb-2 flex items-center gap-2">
              <Accessibility className="w-3.5 h-3.5" />
              Accessibility Preferences
            </h3>
            <div className="bg-[#F7F6F2] dark:bg-[#16181D]/60 rounded-xl px-4 border border-[#E2E0D8] dark:border-[#262A33]">
              {renderSwitch(
                'Reduce Motion & Animations',
                'Minimize page transitions and hover animations',
                settings.reducedMotion,
                (val) => updateSettings({ reducedMotion: val })
              )}
              {renderSwitch(
                'Larger Readable Text',
                'Increase base typography size for comfortable study reading',
                settings.largeText,
                (val) => updateSettings({ largeText: val })
              )}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[#E2E0D8] dark:border-[#262A33] bg-[#F7F6F2] dark:bg-[#16181D]/50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className={`px-5 py-2 rounded-xl text-sm font-semibold text-white transition-colors ${
              isHelper
                ? 'bg-[#159C82] hover:bg-[#10806A]'
                : 'bg-[#6554D9] hover:bg-[#5543CA]'
            }`}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
