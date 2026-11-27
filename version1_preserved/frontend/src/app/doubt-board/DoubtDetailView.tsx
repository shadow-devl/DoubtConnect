import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatRelativeTime } from '../../utils/date';
import {
  ArrowLeft,
  CheckCircle2,
  ThumbsUp,
  MessageSquare,
  Send,
  Sparkles,
  Code,
  Share2,
  Bookmark,
  Flag,
  User,
  PlusCircle,
  HelpCircle,
} from 'lucide-react';
import { AnswerDoubtModal } from '../../components/doubts/AnswerDoubtModal';

export const DoubtDetailView: React.FC = () => {
  const {
    doubts,
    selectedDoubtId,
    setCurrentView,
    toggleHelpfulVote,
    addFollowUp,
    updateDoubtStatus,
    currentRole,
    user,
  } = useApp();

  const doubt = doubts.find((d) => d.id === selectedDoubtId) || doubts[0];

  const [followUpText, setFollowUpText] = useState('');
  const [activeResponseIdForFollowUp, setActiveResponseIdForFollowUp] = useState<string | null>(null);
  const [showAnswerModal, setShowAnswerModal] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  if (!doubt) {
    return (
      <div className="p-8 text-center">
        <p className="text-slate-600 font-medium">Question not found.</p>
        <button
          onClick={() => setCurrentView('doubt-board')}
          className="mt-3 text-xs font-bold text-brand-600 hover:underline"
        >
          Return to Doubt Board
        </button>
      </div>
    );
  }

  const handleSendFollowUp = (responseId: string) => {
    if (!followUpText.trim()) return;
    addFollowUp(doubt.id, responseId, followUpText.trim());
    setFollowUpText('');
    setActiveResponseIdForFollowUp(null);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Navigation & Status Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentView('doubt-board')}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Doubt Board</span>
        </button>

        <div className="flex items-center gap-2">
          {doubt.status !== 'resolved' ? (
            <button
              onClick={() => updateDoubtStatus(doubt.id, 'resolved')}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Mark as Resolved
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Resolved
            </span>
          )}

          <button
            onClick={() => setIsBookmarked((prev) => !prev)}
            title="Bookmark this explanation"
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
              isBookmarked
                ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300'
                : 'border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Doubt Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        {/* Header Tags & Status */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/40">
              {doubt.subject}
            </span>
            {doubt.topic && (
              <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {doubt.topic}
              </span>
            )}
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              doubt.status === 'resolved'
                ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
                : doubt.status === 'in_progress'
                ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-300 dark:border-amber-800'
                : doubt.status === 'answered'
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800'
                : 'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-300 dark:border-rose-800'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {doubt.status === 'in_progress'
              ? 'In Progress'
              : doubt.status.charAt(0).toUpperCase() + doubt.status.slice(1)}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          {doubt.title}
        </h1>

        {/* Author info */}
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-bold">
            {doubt.isAnonymous ? '?' : doubt.authorName.charAt(0)}
          </div>
          <span className="font-bold text-slate-800 dark:text-slate-200">
            {doubt.isAnonymous ? 'Anonymous Student' : `${doubt.authorName} (Student)`}
          </span>
          <span>•</span>
          <span>Posted {formatRelativeTime(doubt.createdAt)}</span>
        </div>

        {/* Description body */}
        <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed pt-2">
          {doubt.description}
        </div>

        {/* Structured context boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          {doubt.whatTried && (
            <div className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
              <span className="font-bold text-slate-800 dark:text-slate-300 block mb-1">
                What student already tried:
              </span>
              <p className="text-slate-700 dark:text-slate-400">{doubt.whatTried}</p>
            </div>
          )}

          {doubt.whereStuck && (
            <div className="rounded-xl bg-amber-50/60 p-3 text-xs dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50">
              <span className="font-bold text-amber-950 dark:text-amber-300 block mb-1">
                Where student is stuck:
              </span>
              <p className="text-amber-900 dark:text-amber-300/90">{doubt.whereStuck}</p>
            </div>
          )}
        </div>

        {/* Code Snippet if present */}
        {doubt.codeSnippet && (
          <div className="pt-2">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-300 block mb-1">
              Provided Code Snippet:
            </span>
            <pre className="rounded-xl bg-slate-900 p-4 font-mono text-xs text-emerald-400 overflow-x-auto border border-slate-800">
              <code>{doubt.codeSnippet}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Responses Section Header */}
      <div className="flex items-center justify-between pt-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          <span>Peer Explanations ({doubt.responses.length})</span>
        </h2>

        <button
          onClick={() => setShowAnswerModal(true)}
          className="flex items-center gap-1.5 rounded-xl border border-brand-500/30 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800 hover:bg-brand-100 dark:bg-brand-950/50 dark:text-brand-300 dark:hover:bg-brand-950 transition-colors"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          Volunteer an Explanation
        </button>
      </div>

      {/* Responses List */}
      <div className="space-y-4">
        {doubt.responses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-800">
            <p className="text-xs text-slate-600 font-medium">
              No explanations submitted yet. Available peer explainers have been notified!
            </p>
            <button
              onClick={() => setShowAnswerModal(true)}
              className="mt-3 text-xs font-bold text-brand-600 hover:underline"
            >
              Be the first to help this student
            </button>
          </div>
        ) : (
          doubt.responses.map((resp, idx) => (
            <div
              key={resp.id}
              style={{ animationDelay: `${Math.min(idx, 6) * 80}ms` }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4 animate-slideUp"
            >
              {/* Explainer Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={resp.authorAvatar}
                    alt={resp.authorName}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-500/20"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {resp.authorName}
                      </span>
                      <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-800 dark:bg-brand-950 dark:text-brand-300">
                        Peer Explainer
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {resp.authorSubjectTag} Explainer • {formatRelativeTime(resp.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Helpful button */}
                <button
                  onClick={() => toggleHelpfulVote(doubt.id, resp.id)}
                  className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                    resp.userVotedHelpful
                      ? 'border-brand-500 bg-brand-50 text-brand-800 dark:bg-brand-950 dark:text-brand-300 shadow-sm'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <ThumbsUp className={`w-3.5 h-3.5 ${resp.userVotedHelpful ? 'fill-current' : ''}`} />
                  <span>Helpful ({resp.helpfulVotes})</span>
                </button>
              </div>

              {/* Explanation Content */}
              <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                {resp.content}
              </div>

              {/* Step by Step Breakdown */}
              {resp.steps && resp.steps.length > 0 && (
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-200 block">
                    Structured Intuition Steps:
                  </span>
                  <div className="space-y-1.5">
                    {resp.steps.map((st, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-800 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="font-medium">{st}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ASCII Diagram or Example Box */}
              {resp.exampleDiagram && (
                <div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-300 block mb-1">
                    Visual Walkthrough Example:
                  </span>
                  <pre className="rounded-xl bg-slate-900 p-4 font-mono text-xs text-emerald-400 overflow-x-auto border border-slate-800">
                    <code>{resp.exampleDiagram}</code>
                  </pre>
                </div>
              )}

              {/* Follow-up thread */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-300 block">
                  Clarification Discussion:
                </span>

                {resp.followUps.map((fu) => (
                  <div
                    key={fu.id}
                    className={`rounded-xl p-3 text-xs ${
                      fu.authorRole === 'helper'
                        ? 'bg-brand-50/60 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-900/40 ml-4'
                        : 'bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900 dark:text-slate-200">
                        {fu.authorName} ({fu.authorRole === 'helper' ? 'Peer Explainer' : 'Student'})
                      </span>
                      <span className="text-[10px] text-slate-500">Just now</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 font-medium">{fu.content}</p>
                  </div>
                ))}

                {/* Follow-up Input */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={activeResponseIdForFollowUp === resp.id ? followUpText : ''}
                    onFocus={() => setActiveResponseIdForFollowUp(resp.id)}
                    onChange={(e) => {
                      setActiveResponseIdForFollowUp(resp.id);
                      setFollowUpText(e.target.value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSendFollowUp(resp.id);
                    }}
                    placeholder="Ask a clarifying follow-up question..."
                    className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                  <button
                    onClick={() => handleSendFollowUp(resp.id)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm hover:bg-brand-700"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Answer Doubt Modal */}
      {showAnswerModal && (
        <AnswerDoubtModal
          doubt={doubt}
          onClose={() => setShowAnswerModal(false)}
        />
      )}
    </div>
  );
};
