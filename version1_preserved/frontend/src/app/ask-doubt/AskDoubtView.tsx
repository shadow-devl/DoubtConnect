import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SUBJECT_TOPIC_MAPPING, SUBJECT_CATEGORIES } from '@shared/constants';
import { UrgencyLevel, SessionFormat } from '@shared/types';
import {
  HelpCircle,
  Sparkles,
  Upload,
  Code,
  AlertCircle,
  CheckCircle2,
  Send,
  Eye,
  FileImage,
  X,
  Shield,
  FileCode,
} from 'lucide-react';

export const AskDoubtView: React.FC = () => {
  const { addDoubt, setCurrentView, doubts, user } = useApp();

  const [title, setTitle] = useState('Deletion in BST when node has two children');
  const [subject, setSubject] = useState('Data Structures');
  const [topic, setTopic] = useState('Binary Search Tree');
  const [description, setDescription] = useState(
    'I am confused about how to delete a node from a BST when it has two children. I understand the cases for 0 and 1 child, but not this one.'
  );
  const [whatTried, setWhatTried] = useState(
    'I checked my notes and watched a video, but I am still not clear about the replacement step.'
  );
  const [whereStuck, setWhereStuck] = useState('Choosing the correct replacement node');
  const [urgency, setUrgency] = useState<UrgencyLevel>('medium');
  const [preferredFormat, setPreferredFormat] = useState<SessionFormat>('online');
  const [isAnonymous, setIsAnonymous] = useState(false);

  // Optional attachments
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [codeSnippet, setCodeSnippet] = useState('');
  const [mockAttachmentName, setMockAttachmentName] = useState<string | null>(null);

  // Available topics for selected subject
  const availableTopics = SUBJECT_TOPIC_MAPPING[subject] || ['General Concept'];

  // Similar questions finder (Section 17.B)
  const similarQuestions = title.trim().length > 4
    ? doubts.filter(
        (d) =>
          d.subject === subject ||
          d.title.toLowerCase().includes(title.toLowerCase().split(' ')[0])
      ).slice(0, 2)
    : [];

  const handleSimulateUpload = () => {
    if (mockAttachmentName) {
      setMockAttachmentName(null);
    } else {
      setMockAttachmentName('bst_notes_diagram.png (240 KB)');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subject || !description.trim()) {
      return;
    }

    const createdDoubtId = addDoubt({
      title: title.trim(),
      subject,
      topic,
      description: description.trim(),
      whatTried: whatTried.trim(),
      whereStuck: whereStuck.trim(),
      urgency,
      preferredFormat,
      isAnonymous,
      authorId: 'usr_student_aarav',
      authorName: isAnonymous ? 'Anonymous Student' : 'Aarav Patel',
      codeSnippet: codeSnippet.trim() ? codeSnippet : undefined,
      imageAttachment: mockAttachmentName ? 'attached_diagram.png' : undefined,
      tags: [subject, topic].filter(Boolean),
    });

    // Lead directly to matching suggestions!
    setCurrentView('matching-suggestions', { doubtId: createdDoubtId });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Ask a Doubt
        </h1>
        <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
          Describe your question in detail so peer explainers can give you clear, structured intuition outside class.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form (2 cols) */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4 animate-fadeInUp"
        >
          {/* Doubt Title */}
          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-1">
              Doubt Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Deletion in BST when node has two children"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              required
            />
          </div>

          {/* Subject & Topic Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-1">
                Subject *
              </label>
              <select
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  const newTopics = SUBJECT_TOPIC_MAPPING[e.target.value] || [];
                  if (newTopics.length > 0) setTopic(newTopics[0]);
                }}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {SUBJECT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-1">
                Specific Topic *
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {availableTopics.map((top) => (
                  <option key={top} value={top}>
                    {top}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Detailed Question Description */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-900 dark:text-slate-200">
                Describe your doubt *
              </label>
              <span
                className={`text-[11px] font-semibold ${
                  description.length > 450 ? 'text-amber-600' : 'text-slate-400'
                }`}
              >
                {description.length} / 500
              </span>
            </div>
            <textarea
              rows={4}
              maxLength={500}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the concept you're stuck on and why it isn't making sense..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              required
            />
          </div>

          {/* What have you already tried? */}
          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-1">
              What have you already tried?
            </label>
            <input
              type="text"
              value={whatTried}
              onChange={(e) => setWhatTried(e.target.value)}
              placeholder="e.g. I checked lecture slides and traced the 1-child case..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          {/* Where are you stuck & Urgency */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-1">
                Where are you stuck?
              </label>
              <input
                type="text"
                value={whereStuck}
                onChange={(e) => setWhereStuck(e.target.value)}
                placeholder="e.g. Choosing the replacement node"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-1">
                Urgency
              </label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="low">🟢 Low (Exam next week)</option>
                <option value="medium">🟡 Medium (Assignment due in 2 days)</option>
                <option value="high">🔴 High (Stuck right now)</option>
              </select>
            </div>
          </div>

          {/* Attachments optional buttons */}
          <div className="pt-2">
            <span className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-2">
              Attach (Optional)
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSimulateUpload}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  mockAttachmentName
                    ? 'border-brand-500 bg-brand-50 text-brand-800 dark:bg-brand-950 dark:text-brand-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Upload className="w-3.5 h-3.5 text-slate-500" />
                <span>{mockAttachmentName ? mockAttachmentName : 'Upload Image / Diagram'}</span>
                {mockAttachmentName && (
                  <X
                    className="w-3.5 h-3.5 ml-1 text-slate-400 hover:text-slate-600"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMockAttachmentName(null);
                    }}
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowCodeInput((prev) => !prev)}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  showCodeInput
                    ? 'border-brand-500 bg-brand-50 text-brand-800 dark:bg-brand-950 dark:text-brand-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Code className="w-3.5 h-3.5 text-slate-500" />
                <span>{showCodeInput ? 'Hide Code Editor' : 'Add Code Snippet'}</span>
              </button>
            </div>

            {showCodeInput && (
              <div className="mt-3">
                <textarea
                  rows={4}
                  value={codeSnippet}
                  onChange={(e) => setCodeSnippet(e.target.value)}
                  placeholder="// Paste your code snippet here (C++, Java, Python, SQL)..."
                  className="w-full font-mono rounded-xl border border-slate-300 bg-slate-900 p-3 text-xs text-emerald-400 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>
            )}
          </div>

          {/* Anonymous toggle */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <span>Post anonymously to the public doubt board</span>
            </label>
            {isAnonymous && (
              <span className="text-[11px] font-semibold text-brand-600 dark:text-brand-400">
                Display: Anonymous Student
              </span>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-brand-500/25 hover:bg-brand-700 hover:scale-[1.02] btn-shine transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              Submit Doubt & Match Helpers
            </button>
          </div>
        </form>

        {/* Sidebar Hints & Similar Questions (1 col) */}
        <div className="space-y-4 animate-fadeInUp anim-delay-150">
          {/* Quality Guidance Card */}
          <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-4 hover-lift transition-all dark:border-brand-900/60 dark:bg-brand-950/30">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-900 dark:text-brand-300 mb-2">
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span>Tips for Clear Questions</span>
            </div>
            <ul className="space-y-2 text-xs font-medium text-brand-950/90 dark:text-brand-300/80">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 flex-shrink-0 mt-0.5" />
                <span>Specify the exact step where you got stuck.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 flex-shrink-0 mt-0.5" />
                <span>Share your initial thought process or notes.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 flex-shrink-0 mt-0.5" />
                <span>Helpers prioritize clear questions with code/diagrams.</span>
              </li>
            </ul>
          </div>

          {/* Similar Questions Preview */}
          {similarQuestions.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-200 mb-2">
                <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                <span>Similar Answered Questions</span>
              </div>
              <div className="space-y-2">
                {similarQuestions.map((q) => (
                  <div
                    key={q.id}
                    onClick={() => {
                      setCurrentView('doubt-detail', { doubtId: q.id });
                    }}
                    className="cursor-pointer rounded-lg p-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 border border-slate-200 dark:border-slate-800"
                  >
                    <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline line-clamp-1">
                      {q.title}
                    </p>
                    <span className="text-[10px] text-slate-500">
                      {q.responses.length} explanation available
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
