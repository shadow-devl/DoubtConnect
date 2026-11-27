import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatRelativeTime } from '../../utils/date';
import {
  ArrowLeft,
  CheckCircle2,
  ThumbsUp,
  MessageSquare,
  Send,
  PlusCircle,
  RotateCcw,
  BookOpen,
  Check,
  X,
} from 'lucide-react';
import { AnswerDoubtModal } from '../../components/doubts/AnswerDoubtModal';
import { UniversalDiagramViewer } from '../../components/common/diagrams';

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
    showToast,
  } = useApp();

  const doubt = doubts.find((d) => d.id === selectedDoubtId) || doubts[0];

  const [followUpText, setFollowUpText] = useState('');
  const [activeResponseIdForFollowUp, setActiveResponseIdForFollowUp] = useState<string | null>(null);
  const [showAnswerModal, setShowAnswerModal] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const [isConfirmingResolve, setIsConfirmingResolve] = useState(false);
  const [learningTakeaway, setLearningTakeaway] = useState('');
  const [recordedTakeaway, setRecordedTakeaway] = useState<string | null>(null);

  if (!doubt) {
    return (
      <div className="p-8 text-center">
        <p className="text-[#575B66] font-medium">Question not found.</p>
        <button
          type="button"
          onClick={() => setCurrentView('doubt-board')}
          className="mt-3 text-xs font-bold text-[#6554D9] hover:underline"
        >
          Back to Learning Hub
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

  const handleConfirmResolve = () => {
    updateDoubtStatus(doubt.id, 'resolved');
    if (learningTakeaway.trim()) {
      setRecordedTakeaway(learningTakeaway.trim());
    }
    setIsConfirmingResolve(false);
  };

  const handleReopenDoubt = () => {
    updateDoubtStatus(doubt.id, 'in_progress');
    showToast('Doubt reopened for follow-up.', 'info');
  };

  const isResolved = doubt.status === 'resolved';
  const canResolve = currentRole === 'student' && doubt.authorId === user.id;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Back Link */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCurrentView('doubt-board')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#575B66] hover:text-[#20232B] dark:text-[#9CA3AF] dark:hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Learning Hub</span>
        </button>

        {isResolved && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF9F6] px-3 py-1 text-xs font-bold text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Resolved
          </span>
        )}
      </div>

      {/* Main Question Card */}
      <div className="rounded-2xl border border-[#E2E0D8] bg-white p-6 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#F4F2FD] px-2.5 py-0.5 text-xs font-bold text-[#6554D9] dark:bg-[#302674] dark:text-[#D5CDF7]">
              {doubt.subject}
            </span>
            {doubt.topic && (
              <span className="rounded-md bg-[#EFEEE9] px-2.5 py-0.5 text-xs font-semibold text-[#3E424D] dark:bg-[#262A33] dark:text-[#D1D5DB]">
                {doubt.topic}
              </span>
            )}
          </div>

          <span className="text-xs font-bold capitalize text-[#737783]">
            Status: {doubt.status.replace('_', ' ')}
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-extrabold text-[#20232B] dark:text-[#F2F3F5]">
          {doubt.title}
        </h1>

        <div className="flex items-center gap-2 text-xs text-[#737783]">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EFEEE9] text-[#20232B] dark:bg-[#262A33] dark:text-[#F2F3F5] text-[10px] font-bold">
            {doubt.isAnonymous ? '?' : doubt.authorName.charAt(0)}
          </div>
          <span className="font-semibold text-[#20232B] dark:text-[#F2F3F5]">
            {doubt.isAnonymous ? 'Anonymous Student' : doubt.authorName}
          </span>
          <span>&bull;</span>
          <span>Posted {formatRelativeTime(doubt.createdAt)}</span>
        </div>

        <p className="text-xs sm:text-sm text-[#20232B] dark:text-[#E5E7EB] leading-relaxed">
          {doubt.description}
        </p>

        {(doubt.whatTried || doubt.whereStuck) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {doubt.whatTried && (
              <div className="rounded-xl bg-[#F7F6F2] p-3.5 text-xs dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]">
                <span className="font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                  Already Tried
                </span>
                <p className="text-[#575B66] dark:text-[#9CA3AF]">{doubt.whatTried}</p>
              </div>
            )}
            {doubt.whereStuck && (
              <div className="rounded-xl bg-[#FDF5E6] p-3.5 text-xs dark:bg-[#3B2508] border border-[#FAE7C5] dark:border-[#784F14]">
                <span className="font-bold text-[#966418] dark:text-[#EEB85C] block mb-1">
                  Specific Bottleneck
                </span>
                <p className="text-[#784F14] dark:text-[#FAE7C5]">{doubt.whereStuck}</p>
              </div>
            )}
          </div>
        )}

        {doubt.codeSnippet && (
          <pre className="rounded-xl bg-[#16181D] p-4 font-mono text-xs text-[#34B99F] overflow-x-auto border border-[#2E323D]">
            <code>{doubt.codeSnippet}</code>
          </pre>
        )}

        {(doubt.imageAttachment || doubt.attachmentName) && (
          <div className="p-3 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] dark:border-[#2E323D] dark:bg-[#262A33] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {doubt.imageAttachment?.startsWith('data:image') ? (
                <img
                  src={doubt.imageAttachment}
                  alt={doubt.attachmentName || 'Attachment'}
                  onClick={() => setLightboxImage(doubt.imageAttachment!)}
                  className="w-14 h-14 rounded-lg object-cover border border-[#E2E0D8] cursor-zoom-in"
                />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-[#EAE6FB] text-[#6554D9] flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] truncate">
                  {doubt.attachmentName || 'Attachment'}
                </p>
                <p className="text-[11px] text-[#737783]">
                  {doubt.attachmentSize ? `${Math.round(doubt.attachmentSize / 1024)} KB` : 'Coursework file'}
                </p>
              </div>
            </div>
            {doubt.imageAttachment?.startsWith('data:image') && (
              <button
                type="button"
                onClick={() => setLightboxImage(doubt.imageAttachment!)}
                className="px-3 py-1.5 rounded-lg border border-[#E2E0D8] bg-white text-xs font-bold text-[#20232B] dark:border-[#2E323D] dark:bg-[#1E2128] dark:text-[#F2F3F5]"
              >
                Preview
              </button>
            )}
          </div>
        )}
      </div>

      {/* Responses Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-[#20232B] dark:text-[#F2F3F5] flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#6554D9]" />
          <span>Peer Explanations ({doubt.responses.length})</span>
        </h2>

        <button
          type="button"
          onClick={() => setShowAnswerModal(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#6554D9] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#5746C8] transition-colors"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>Add Explanation</span>
        </button>
      </div>

      {/* Responses */}
      <div className="space-y-4">
        {doubt.responses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CECBC0] bg-white p-8 text-center dark:border-[#2E323D] dark:bg-[#1E2128]">
            <p className="text-xs text-[#737783]">
              No explanations posted yet. Contribute an explanation to help this student.
            </p>
          </div>
        ) : (
          doubt.responses.map((resp) => (
            <div
              key={resp.id}
              className="rounded-2xl border border-[#E2E0D8] bg-white p-6 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <img
                    src={resp.authorAvatar}
                    alt={resp.authorName}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5]">
                      {resp.authorName}
                    </span>
                    <p className="text-[11px] text-[#737783]">
                      {resp.authorSubjectTag} &bull; {formatRelativeTime(resp.createdAt)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleHelpfulVote(doubt.id, resp.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                    resp.userVotedHelpful
                      ? 'border-[#159C82] bg-[#EBF9F6] text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]'
                      : 'border-[#E2E0D8] text-[#575B66] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]'
                  }`}
                >
                  <ThumbsUp className={`w-3.5 h-3.5 ${resp.userVotedHelpful ? 'fill-current' : ''}`} />
                  <span>Helpful ({resp.helpfulVotes})</span>
                </button>
              </div>

              <div className="text-xs sm:text-sm text-[#20232B] dark:text-[#E5E7EB] whitespace-pre-line leading-relaxed">
                {resp.content}
              </div>

              {resp.steps && resp.steps.length > 0 && (
                <div className="rounded-xl bg-[#F7F6F2] p-4 dark:bg-[#262A33] space-y-1.5">
                  <span className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                    Key Steps
                  </span>
                  {resp.steps.map((st, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2 text-xs text-[#3E424D] dark:text-[#D1D5DB]">
                      <CheckCircle2 className="w-4 h-4 text-[#159C82] flex-shrink-0 mt-0.5" />
                      <span>{st}</span>
                    </div>
                  ))}
                </div>
              )}

              {resp.exampleDiagram && (
                <UniversalDiagramViewer
                  rawDiagramText={resp.exampleDiagram}
                  topic={doubt.topic}
                  subject={doubt.subject}
                />
              )}

              {/* Follow-up Thread */}
              <div className="pt-3 border-t border-[#EFEEE9] dark:border-[#2E323D] space-y-2.5">
                {resp.followUps.map((fu) => (
                  <div
                    key={fu.id}
                    className={`rounded-xl p-3 text-xs ${
                      fu.authorRole === 'helper'
                        ? 'bg-[#F4F2FD] dark:bg-[#262A33] ml-4'
                        : 'bg-[#F7F6F2] dark:bg-[#262A33]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-[#20232B] dark:text-[#F2F3F5]">
                        {fu.authorName}
                      </span>
                      <span className="text-[10px] text-[#737783]">
                        {formatRelativeTime(fu.createdAt)}
                      </span>
                    </div>
                    <p className="text-[#3E424D] dark:text-[#D1D5DB]">{fu.content}</p>
                  </div>
                ))}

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
                    placeholder="Ask a follow-up question..."
                    className="flex-1 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3.5 py-2 text-xs text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSendFollowUp(resp.id)}
                    aria-label="Send follow-up"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6554D9] text-white hover:bg-[#5746C8]"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* SINGLE Prominent Resolution Action directly below explanations (for doubt owner) */}
      {canResolve && (
        <div className="pt-2">
          {!isResolved ? (
            <div className="rounded-2xl border border-[#A3E4D7] bg-[#EBF9F6] p-5 dark:border-[#0B5346] dark:bg-[#1E2128]">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
                    Did this explanation clear your doubt?
                  </h3>
                  <p className="text-xs text-[#575B66] dark:text-[#9CA3AF] mt-0.5">
                    Mark this doubt as resolved once your concept is clear.
                  </p>
                </div>

                {!isConfirmingResolve ? (
                  <button
                    type="button"
                    onClick={() => setIsConfirmingResolve(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#159C82] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#11826C] transition-colors flex-shrink-0"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Mark as Resolved</span>
                  </button>
                ) : (
                  <div className="w-full md:w-auto flex-1 max-w-md space-y-2.5">
                    <input
                      type="text"
                      value={learningTakeaway}
                      onChange={(e) => setLearningTakeaway(e.target.value)}
                      placeholder="Optional takeaway note for your revision..."
                      className="w-full rounded-xl border border-[#E2E0D8] bg-white px-3.5 py-2 text-xs text-[#20232B] focus:border-[#159C82] focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsConfirmingResolve(false)}
                        className="rounded-xl px-3 py-1.5 text-xs font-bold text-[#575B66]"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmResolve}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#159C82] px-4 py-1.5 text-xs font-bold text-white"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Confirm Resolve</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#A3E4D7] bg-[#EBF9F6] p-5 dark:border-[#0B5346] dark:bg-[#1E2128] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-[#11826C] dark:text-[#A3E4D7]">
                  Doubt Marked as Resolved
                </h3>
                {(recordedTakeaway || learningTakeaway) && (
                  <p className="text-xs text-[#3E424D] dark:text-[#D1D5DB] mt-1">
                    Takeaway: "{recordedTakeaway || learningTakeaway}"
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handleReopenDoubt}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#159C82] bg-white px-3.5 py-2 text-xs font-bold text-[#11826C] dark:bg-[#262A33] dark:text-[#A3E4D7]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reopen</span>
              </button>
            </div>
          )}
        </div>
      )}

      {showAnswerModal && (
        <AnswerDoubtModal doubt={doubt} onClose={() => setShowAnswerModal(false)} />
      )}

      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[90vh] rounded-2xl bg-[#16181D] p-2"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={lightboxImage} alt="Preview" className="max-h-[85vh] w-auto rounded-xl" />
          </div>
        </div>
      )}
    </div>
  );
};
