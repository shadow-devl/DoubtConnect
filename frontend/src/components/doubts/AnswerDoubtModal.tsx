import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Doubt } from '@shared/types';
import { X, Send, Code, Sparkles, HelpCircle } from 'lucide-react';

interface AnswerDoubtModalProps {
  doubt: Doubt | null;
  onClose: () => void;
}

export const AnswerDoubtModal: React.FC<AnswerDoubtModalProps> = ({ doubt, onClose }) => {
  const { addResponseToDoubt, showToast } = useApp();

  const [content, setContent] = useState('');
  const [step1, setStep1] = useState('');
  const [step2, setStep2] = useState('');
  const [step3, setStep3] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [diagramType, setDiagramType] = useState<string>(() => {
    const t = (doubt?.topic || '').toLowerCase();
    if (t.includes('tree') || t.includes('bst')) return 'bst_deletion';
    if (t.includes('tcp') || t.includes('udp')) return 'tcp_handshake';
    if (t.includes('scheduling') || t.includes('sjf')) return 'os_scheduling';
    if (t.includes('join') || t.includes('sql')) return 'sql_joins';
    return 'none';
  });

  if (!doubt) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      showToast('Please provide an explanation', 'warning');
      return;
    }

    const steps = [step1, step2, step3].filter((s) => s.trim().length > 0);

    // Map diagram type to exampleDiagram text or preset
    let diagramText: string | undefined = undefined;
    if (diagramType === 'bst_deletion') {
      diagramText = `     [50]               Delete 50:
    /    \\              1. Inorder successor = 60 (leftmost in right subtree)
  [30]   [70]           2. Replace 50 with 60
        /    \\          3. Delete original 60 from right subtree
      [60]   [80]`;
    } else if (diagramType === 'tcp_handshake') {
      diagramText = `Client                Server
  | ----- SYN(100) ----> |
  | <-- SYN(300)+ACK(101)-|
  | ----- ACK(301) ----> | [ESTABLISHED]`;
    } else if (diagramType === 'os_scheduling') {
      diagramText = `[New] -> [Ready Queue] -> [CPU Running] -> [Terminated]
           ^                     |
           +--- [Wait for I/O] <-+`;
    } else if (diagramType === 'sql_joins') {
      diagramText = `( Table A ( MATCH: IDs 1,2,3 ) Table B )
LEFT JOIN preserves A's non-matching rows with NULL padding`;
    } else if (codeSnippet.includes('/') && codeSnippet.includes('\\')) {
      diagramText = codeSnippet;
    }

    addResponseToDoubt(doubt.id, {
      content,
      steps: steps.length > 0 ? steps : undefined,
      codeSnippet: codeSnippet.trim() ? codeSnippet : undefined,
      exampleDiagram: diagramText,
    });

    showToast('Explanation & visual diagram published successfully!', 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#20232B]/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#E2E0D8] bg-white p-6 shadow-2xl dark:border-[#2E323D] dark:bg-[#1E2128] animate-scaleIn">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg text-[#737783] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6554D9] dark:text-[#907EE7]">
            <Sparkles className="w-3.5 h-3.5" />
            Peer Explanation
          </span>
          <h2 className="text-base font-bold text-[#20232B] dark:text-[#F2F3F5] mt-1">
            Answer: {doubt.title}
          </h2>
          <div className="mt-2 p-2.5 rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] text-xs text-[#575B66] dark:text-[#9CA3AF]">
            <strong className="text-[#20232B] dark:text-[#F2F3F5]">Where stuck:</strong> {doubt.whereStuck || 'General concept clarification'}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
              Your Explanation *
            </label>
            <textarea
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Explain the intuition clearly so the student understands why..."
              className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] p-3 text-xs text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
              Numbered Steps (Optional)
            </label>
            <div className="space-y-2">
              <input
                type="text"
                value={step1}
                onChange={(e) => setStep1(e.target.value)}
                placeholder="Step 1..."
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs text-[#20232B] focus:border-[#6554D9] focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              />
              <input
                type="text"
                value={step2}
                onChange={(e) => setStep2(e.target.value)}
                placeholder="Step 2..."
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs text-[#20232B] focus:border-[#6554D9] focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              />
              <input
                type="text"
                value={step3}
                onChange={(e) => setStep3(e.target.value)}
                placeholder="Step 3..."
                className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs text-[#20232B] focus:border-[#6554D9] focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#20232B] dark:text-[#F2F3F5] block mb-1">
              Optional Code Snippet
            </label>
            <textarea
              rows={3}
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              placeholder="// Paste example code here"
              className="w-full font-mono rounded-xl border border-[#2E323D] bg-[#16181D] p-2.5 text-xs text-[#34B99F]"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EFEEE9] dark:border-[#2E323D]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E2E0D8] px-4 py-2 text-xs font-bold text-[#3E424D] hover:bg-[#EFEEE9] dark:border-[#2E323D] dark:text-[#D1D5DB] dark:hover:bg-[#2E323D]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6554D9] px-5 py-2 text-xs font-bold text-white hover:bg-[#5746C8]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Explanation</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
