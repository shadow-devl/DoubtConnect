import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { SUBJECT_TOPIC_MAPPING, SUBJECT_CATEGORIES } from '@shared/constants';
import { UrgencyLevel, SessionFormat } from '@shared/types';
import {
  HelpCircle,
  Upload,
  Code,
  CheckCircle2,
  Send,
  FileImage,
  X,
  BookOpen,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';

export const AskDoubtView: React.FC = () => {
  const { addDoubt, setCurrentView, doubts, user, showToast } = useApp();

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Data Structures');
  const [topic, setTopic] = useState('Binary Search Tree');
  const [description, setDescription] = useState('');
  const [whatTried, setWhatTried] = useState('');
  const [whereStuck, setWhereStuck] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('medium');
  const [preferredFormat, setPreferredFormat] = useState<SessionFormat>('online');
  const [isAnonymous, setIsAnonymous] = useState(false);

  const [showCodeInput, setShowCodeInput] = useState(false);
  const [codeSnippet, setCodeSnippet] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submittedDoubtId, setSubmittedDoubtId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    size: number;
    formattedSize: string;
    type: string;
    dataUrl?: string;
  } | null>(null);

  const suggestedTopics = SUBJECT_TOPIC_MAPPING[subject] || ['General Concept'];

  const similarQuestions =
    title.trim().length > 4
      ? doubts
          .filter(
            (d) =>
              d.subject === subject &&
              d.title.toLowerCase().includes(title.toLowerCase().split(' ')[0])
          )
          .slice(0, 2)
      : [];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      showToast('Attachment must be 5 MB or smaller.', 'warning');
      return;
    }

    const sizeInKb = Math.max(1, Math.round(file.size / 1024));
    const formattedSize = sizeInKb > 1024 ? `${(sizeInKb / 1024).toFixed(1)} MB` : `${sizeInKb} KB`;

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setAttachedFile({
          name: file.name,
          size: file.size,
          formattedSize,
          type: file.type,
          dataUrl: reader.result as string,
        });
        showToast(`Attached ${file.name} (${formattedSize})`, 'success');
      };
      reader.readAsDataURL(file);
    } else {
      setAttachedFile({
        name: file.name,
        size: file.size,
        formattedSize,
        type: file.type,
      });
      showToast(`Attached ${file.name} (${formattedSize})`, 'success');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setValidationError(null);

    if (title.trim().length < 5) {
      setValidationError('Question title must be at least 5 characters.');
      return;
    }
    if (!topic.trim()) {
      setValidationError('Please enter the specific topic or concept.');
      return;
    }
    if (description.trim().length < 10) {
      setValidationError('Please describe your coursework problem in at least 10 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      const createdId = await addDoubt({
        title: title.trim(),
        subject,
        topic: topic.trim(),
        description: description.trim(),
        whatTried: whatTried.trim(),
        whereStuck: whereStuck.trim(),
        urgency,
        preferredFormat,
        isAnonymous,
        authorId: user.id,
        authorName: isAnonymous ? 'Anonymous Student' : user.name,
        codeSnippet: codeSnippet.trim() ? codeSnippet : undefined,
        imageAttachment: attachedFile?.dataUrl || (attachedFile ? attachedFile.name : undefined),
        attachmentName: attachedFile?.name,
        attachmentSize: attachedFile?.size,
        tags: [subject, topic.trim()].filter(Boolean),
      });
      setSubmittedDoubtId(createdId);
    } catch (err: any) {
      setValidationError(err?.message || 'Unable to submit doubt. Please review your fields.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setTitle('');
    setDescription('');
    setWhatTried('');
    setWhereStuck('');
    setCodeSnippet('');
    setAttachedFile(null);
    setSubmittedDoubtId(null);
    setValidationError(null);
  };

  if (submittedDoubtId) {
    return (
      <div className="max-w-2xl mx-auto py-6">
        <div className="rounded-2xl border border-[#E2E0D8] bg-white p-8 text-center shadow-sm dark:border-[#2E323D] dark:bg-[#1E2128] space-y-5 animate-scaleIn">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF9F6] text-[#159C82] dark:bg-[#0B5346] dark:text-[#A3E4D7]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-[#20232B] dark:text-[#F2F3F5]">
              Doubt Submitted Successfully
            </h2>
            <p className="text-xs sm:text-sm text-[#737783] dark:text-[#9CA3AF] mt-1">
              Your question is now visible on the Learning Hub and tracked in My Requests.
            </p>
          </div>

          <div className="rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] p-4 text-left dark:border-[#2E323D] dark:bg-[#262A33] space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#6554D9] dark:text-[#907EE7]">
                {subject} &bull; {topic}
              </span>
              <span className="rounded-full bg-[#FDF5E6] px-2.5 py-0.5 text-[10px] font-bold text-[#966418] dark:bg-[#3B2508] dark:text-[#EEB85C]">
                Pending
              </span>
            </div>
            <p className="font-bold text-sm text-[#20232B] dark:text-[#F2F3F5]">{title}</p>
            <p className="text-[#575B66] dark:text-[#9CA3AF] line-clamp-2">{description}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setCurrentView('matching-suggestions', { doubtId: submittedDoubtId })}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6554D9] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#5746C8] transition-colors"
            >
              <span>View Recommended Helpers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('my-doubts')}
              className="rounded-xl border border-[#E2E0D8] px-4 py-2.5 text-xs font-bold text-[#3E424D] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#D1D5DB] dark:hover:bg-[#262A33]"
            >
              Go to My Requests
            </button>
            <button
              type="button"
              onClick={handleResetForm}
              className="text-xs font-semibold text-[#737783] hover:text-[#20232B] dark:hover:text-white px-2"
            >
              Ask Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#20232B] dark:text-[#F2F3F5]">
          Ask a Doubt
        </h1>
        <p className="text-xs sm:text-sm text-[#737783] dark:text-[#9CA3AF] mt-1">
          Describe your coursework question clearly so peer explainers can pinpoint where you are stuck.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 rounded-2xl border border-[#E2E0D8] bg-white p-5 sm:p-6 shadow-sm dark:border-[#2E323D] dark:bg-[#1E2128] space-y-5"
        >
          {validationError && (
            <div className="rounded-xl border border-[#F5D6D7] bg-[#FBEFEF] p-3 text-xs font-semibold text-[#9E3439] flex items-center gap-2 dark:border-[#7F2A2E] dark:bg-[#3D1315] dark:text-[#EBB0B2]">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Subject & Topic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="doubt-subject" className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                Subject *
              </label>
              <select
                id="doubt-subject"
                value={subject}
                onChange={(e) => {
                  const newSub = e.target.value;
                  setSubject(newSub);
                  setTopic(SUBJECT_TOPIC_MAPPING[newSub]?.[0] || 'General Concept');
                }}
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-2 text-xs font-semibold text-[#20232B] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              >
                {SUBJECT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-[#737783]">e.g., Data Structures, DBMS</p>
            </div>

            <div>
              <label htmlFor="doubt-topic" className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                Specific Topic *
              </label>
              <input
                id="doubt-topic"
                type="text"
                maxLength={80}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Binary Search Tree Deletion"
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3.5 py-2 text-xs font-semibold text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
                required
              />
              <p className="mt-1 text-[11px] text-[#737783]">e.g., BST Deletion, 3NF vs BCNF</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-bold text-[#737783] uppercase">Quick topics:</span>
            {suggestedTopics.slice(0, 4).map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setTopic(t)}
                className={`rounded-lg px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  topic === t
                    ? 'bg-[#6554D9] text-white'
                    : 'bg-[#EFEEE9] text-[#3E424D] hover:bg-[#E2E0D8] dark:bg-[#262A33] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Question Title */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="doubt-title" className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5]">
                Question Title *
              </label>
              <span className="text-[11px] text-[#737783]">{title.length}/160</span>
            </div>
            <input
              id="doubt-title"
              type="text"
              maxLength={160}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., How to delete a node with two children in a BST?"
              className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3.5 py-2.5 text-xs font-semibold text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              required
            />
          </div>

          {/* Problem Description */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="doubt-description" className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5]">
                Detailed Problem Explanation *
              </label>
              <span className={`text-[11px] font-semibold ${description.length > 900 ? 'text-[#D99A35]' : 'text-[#737783]'}`}>
                {description.length}/1000
              </span>
            </div>
            <textarea
              id="doubt-description"
              rows={4}
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain what the problem is asking and which specific step or concept isn't making sense..."
              className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] p-3 text-xs font-medium text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5] leading-relaxed"
              required
            />
          </div>

          {/* Already Tried & Where Stuck */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="doubt-tried" className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                What I Have Already Tried
              </label>
              <input
                id="doubt-tried"
                type="text"
                maxLength={300}
                value={whatTried}
                onChange={(e) => setWhatTried(e.target.value)}
                placeholder="e.g., Traced 0 and 1 child cases from notes"
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3.5 py-2 text-xs text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              />
            </div>

            <div>
              <label htmlFor="doubt-stuck" className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                Where Exactly I Am Stuck
              </label>
              <input
                id="doubt-stuck"
                type="text"
                maxLength={300}
                value={whereStuck}
                onChange={(e) => setWhereStuck(e.target.value)}
                placeholder="e.g., Choosing inorder successor vs predecessor"
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3.5 py-2 text-xs text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              />
            </div>
          </div>

          {/* Urgency & Preferred Format */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="doubt-urgency" className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                Urgency
              </label>
              <select
                id="doubt-urgency"
                value={urgency}
                onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-2 text-xs font-semibold text-[#20232B] focus:border-[#6554D9] focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              >
                <option value="low">Low (Studying ahead)</option>
                <option value="medium">Medium (Due within 48 hours)</option>
                <option value="high">High (Blocked right now)</option>
              </select>
            </div>

            <div>
              <label htmlFor="doubt-format" className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
                Preferred Assistance Format
              </label>
              <select
                id="doubt-format"
                value={preferredFormat}
                onChange={(e) => setPreferredFormat(e.target.value as SessionFormat)}
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-2 text-xs font-semibold text-[#20232B] focus:border-[#6554D9] focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              >
                <option value="online">Online Session Workspace</option>
                <option value="in_person">In-Person (Library / Lab)</option>
                <option value="both">Either Online or In-Person</option>
              </select>
            </div>
          </div>

          {/* Optional File Attachment & Code Snippet */}
          <div className="space-y-3 pt-1">
            <span className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block">
              Attachment or Code (Optional, max 5 MB)
            </span>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept="image/*,.pdf,.txt,.doc,.docx,.cpp,.py,.java,.sql,.js,.ts"
              className="hidden"
            />

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs font-semibold text-[#3E424D] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{attachedFile ? attachedFile.name : 'Attach File or Image'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCodeInput((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs font-semibold text-[#3E424D] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
              >
                <Code className="w-3.5 h-3.5" />
                <span>{showCodeInput ? 'Hide Code Snippet' : 'Add Code Snippet'}</span>
              </button>
            </div>

            {attachedFile && (
              <div className="flex items-center gap-3 p-3 rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] dark:border-[#2E323D] dark:bg-[#262A33] max-w-md">
                {attachedFile.dataUrl ? (
                  <img
                    src={attachedFile.dataUrl}
                    alt={attachedFile.name}
                    className="w-12 h-12 rounded-lg object-cover border border-[#E2E0D8]"
                  />
                ) : (
                  <FileImage className="w-6 h-6 text-[#6554D9]" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate text-[#20232B] dark:text-[#F2F3F5]">
                    {attachedFile.name}
                  </p>
                  <p className="text-[11px] text-[#737783]">{attachedFile.formattedSize}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedFile(null)}
                  className="p-1 text-[#737783] hover:text-[#20232B]"
                  aria-label="Remove attachment"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {showCodeInput && (
              <textarea
                rows={4}
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                placeholder="// Paste relevant code snippet..."
                className="w-full font-mono rounded-xl border border-[#2E323D] bg-[#16181D] p-3 text-xs text-[#34B99F] placeholder-[#737783] focus:outline-none"
              />
            )}
          </div>

          {/* Anonymous Checkbox */}
          <div className="pt-2 border-t border-[#EFEEE9] dark:border-[#2E323D]">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[#3E424D] dark:text-[#D1D5DB]">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="h-4 w-4 rounded border-[#E2E0D8] text-[#6554D9] focus:ring-[#6554D9]"
              />
              <span>Post anonymously on the public Learning Hub</span>
            </label>
          </div>

          {/* Single Primary Submit Action */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#EFEEE9] dark:border-[#2E323D]">
            <button
              type="button"
              onClick={() => setCurrentView('dashboard')}
              className="rounded-xl border border-[#E2E0D8] px-4 py-2 text-xs font-bold text-[#3E424D] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6554D9] px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#5746C8] disabled:opacity-50 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Submitting...' : 'Submit Doubt'}</span>
            </button>
          </div>
        </form>

        {/* Side Guidance Panel */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#6554D9] dark:text-[#907EE7]">
              <BookOpen className="w-4 h-4" />
              <span>Writing a Clear Doubt</span>
            </div>
            <ul className="space-y-2 text-xs text-[#575B66] dark:text-[#9CA3AF] leading-relaxed">
              <li>
                <strong className="text-[#20232B] dark:text-[#F2F3F5]">1. Subject vs Topic:</strong> Pair the university course with the exact concept.
              </li>
              <li>
                <strong className="text-[#20232B] dark:text-[#F2F3F5]">2. Show Your Attempt:</strong> Mention what you already ruled out so helpers start where you stopped.
              </li>
            </ul>
          </div>

          {similarQuestions.length > 0 && (
            <div className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#20232B] dark:text-[#F2F3F5]">
                <HelpCircle className="w-3.5 h-3.5 text-[#159C82]" />
                <span>Related Board Questions</span>
              </div>
              <div className="space-y-2">
                {similarQuestions.map((q) => (
                  <button
                    type="button"
                    key={q.id}
                    onClick={() => setCurrentView('doubt-detail', { doubtId: q.id })}
                    className="w-full text-left rounded-xl p-2.5 border border-[#EFEEE9] hover:border-[#6554D9]/50 dark:border-[#2E323D]"
                  >
                    <p className="text-xs font-bold text-[#6554D9] dark:text-[#907EE7] line-clamp-1">
                      {q.title}
                    </p>
                    <span className="text-[10px] text-[#737783]">
                      {q.responses.length} response{q.responses.length === 1 ? '' : 's'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
