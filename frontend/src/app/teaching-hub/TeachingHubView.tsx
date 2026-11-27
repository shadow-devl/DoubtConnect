import React, { useState, useMemo } from 'react';
import {
  FolderKanban,
  BookOpen,
  FileText,
  Code2,
  Link2,
  Plus,
  Search,
  Copy,
  Check,
  Trash2,
  Edit3,
  X,
  Paperclip,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TeachingResource, TeachingResourceCategory } from '@shared/types';
import { SUBJECT_CATEGORIES } from '@shared/constants';

const CATEGORY_META: Record<
  TeachingResourceCategory,
  { label: string; badgeClass: string; icon: React.FC<{ className?: string }> }
> = {
  explanation: {
    label: 'Concept Explanation',
    badgeClass: 'bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399]',
    icon: BookOpen,
  },
  notes: {
    label: 'Study Notes',
    badgeClass: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
    icon: FileText,
  },
  code: {
    label: 'Code Example',
    badgeClass: 'bg-[#6554D9]/10 text-[#6554D9] dark:text-[#A5B4FC]',
    icon: Code2,
  },
  resource: {
    label: 'Academic Resource',
    badgeClass: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
    icon: Link2,
  },
};

export const TeachingHubView: React.FC = () => {
  const {
    teachingResources,
    addTeachingResource,
    updateTeachingResource,
    deleteTeachingResource,
    showToast,
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<'all' | TeachingResourceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TeachingResourceCategory>('explanation');
  const [subject, setSubject] = useState<string>(SUBJECT_CATEGORIES[0] || 'Data Structures');
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [codeLanguage, setCodeLanguage] = useState('cpp');
  const [resourceUrl, setResourceUrl] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return teachingResources.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q)
      );
    });
  }, [teachingResources, activeCategory, searchQuery]);

  const counts = useMemo(
    () => ({
      all: teachingResources.length,
      explanation: teachingResources.filter((r) => r.category === 'explanation').length,
      notes: teachingResources.filter((r) => r.category === 'notes').length,
      code: teachingResources.filter((r) => r.category === 'code').length,
      resource: teachingResources.filter((r) => r.category === 'resource').length,
    }),
    [teachingResources]
  );

  const openCreateModal = () => {
    setEditingId(null);
    setTitle('');
    setCategory('explanation');
    setSubject(SUBJECT_CATEGORIES[0] || 'Data Structures');
    setTopic('');
    setContent('');
    setCodeSnippet('');
    setCodeLanguage('cpp');
    setResourceUrl('');
    setEditorOpen(true);
  };

  const openEditModal = (res: TeachingResource) => {
    setEditingId(res.id);
    setTitle(res.title);
    setCategory(res.category);
    setSubject(res.subject);
    setTopic(res.topic);
    setContent(res.content);
    setCodeSnippet(res.codeSnippet || '');
    setCodeLanguage(res.codeLanguage || 'cpp');
    setResourceUrl(res.resourceUrl || '');
    setEditorOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !topic.trim() || !content.trim()) {
      showToast('Please enter a title, topic, and teaching content.', 'warning');
      return;
    }

    const payload = {
      title: title.trim(),
      category,
      subject,
      topic: topic.trim(),
      content: content.trim(),
      codeSnippet: codeSnippet.trim() || undefined,
      codeLanguage: codeSnippet.trim() ? codeLanguage : undefined,
      resourceUrl: resourceUrl.trim() || undefined,
    };

    if (editingId) {
      updateTeachingResource(editingId, payload);
    } else {
      addTeachingResource(payload);
    }
    setEditorOpen(false);
  };

  const handleCopyCode = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      showToast('Copied to clipboard.', 'success');
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      showToast('Copy failed. Select text manually.', 'warning');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#1E2128] rounded-2xl p-6 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-bold bg-[#159C82]/10 text-[#10806A] dark:text-[#34D399] mb-2">
            <FolderKanban className="w-3.5 h-3.5" />
            Mentor Library
          </div>
          <h1 className="text-2xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
            Teaching Hub
          </h1>
          <p className="text-sm text-[#575B66] dark:text-[#9EA1AA] mt-1">
            Organize your reusable explanations, study notes, code templates, and reference links for mentoring sessions.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#159C82] hover:bg-[#10806A] text-white text-sm font-semibold shadow-md shadow-[#159C82]/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Resource
        </button>
      </div>

      {/* Category Filter Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `All (${counts.all})` },
              { id: 'explanation', label: `Explanations (${counts.explanation})` },
              { id: 'notes', label: `Study Notes (${counts.notes})` },
              { id: 'code', label: `Code Examples (${counts.code})` },
              { id: 'resource', label: `Resources (${counts.resource})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border ${
                activeCategory === tab.id
                  ? 'bg-[#159C82] text-white border-[#159C82] shadow-sm'
                  : 'bg-white dark:bg-[#1E2128] text-[#575B66] dark:text-[#D1D5DB] border-[#E2E0D8] dark:border-[#262A33] hover:border-[#159C82]/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#9EA1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by title, subject, or topic..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white dark:bg-[#1E2128] border border-[#E2E0D8] dark:border-[#262A33] text-[#1E2128] dark:text-[#F7F6F2]"
          />
        </div>
      </div>

      {/* Resources Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#1E2128] rounded-2xl border border-dashed border-[#CECBC0] dark:border-[#2E323D] p-12 text-center">
          <FolderKanban className="w-10 h-10 text-[#159C82]/50 mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
            No matching teaching resources
          </h3>
          <p className="text-xs text-[#737783] dark:text-[#9EA1AA] mt-1 max-w-md mx-auto">
            Create structured explanations or code snippets you can paste directly into Conduct Session chats.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold border border-[#CECBC0] dark:border-[#2E323D] text-[#2E323D] dark:text-[#EFEEE9] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const meta = CATEGORY_META[item.category];
            const Icon = meta.icon;
            return (
              <article
                key={item.id}
                className="bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-[#159C82]/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${meta.badgeClass}`}
                      >
                        <Icon className="w-3 h-3" />
                        {meta.label}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#EFEEE9] dark:bg-[#262A33] text-[#2E323D] dark:text-[#D1D5DB]">
                        {item.subject} • {item.topic}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        aria-label={`Edit ${item.title}`}
                        className="p-1.5 rounded-lg text-[#9EA1AA] hover:text-[#159C82] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33] transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTeachingResource(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="p-1.5 rounded-lg text-[#9EA1AA] hover:text-[#D85D62] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#575B66] dark:text-[#D1D5DB] mt-1.5 whitespace-pre-line leading-relaxed">
                      {item.content}
                    </p>
                  </div>

                  {item.codeSnippet && (
                    <div className="rounded-xl bg-[#16181D] text-[#EFEEE9] p-3.5 border border-[#262A33] relative">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#9EA1AA] mb-2">
                        <span>{item.codeLanguage || 'code'}</span>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(item.id, item.codeSnippet!)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#34D399] hover:underline"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="w-3 h-3" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="text-xs font-mono overflow-x-auto leading-relaxed">
                        <code>{item.codeSnippet}</code>
                      </pre>
                    </div>
                  )}

                  {item.attachmentName && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFEEE9] dark:bg-[#262A33] text-xs text-[#2E323D] dark:text-[#D1D5DB]">
                      <Paperclip className="w-3.5 h-3.5 text-[#159C82]" />
                      {item.attachmentName}
                    </div>
                  )}

                  {item.resourceUrl && (
                    <a
                      href={item.resourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10806A] dark:text-[#34D399] hover:underline"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open External Reference
                    </a>
                  )}
                </div>

                <div className="pt-3 border-t border-[#EFEEE9] dark:border-[#262A33] flex items-center justify-between text-[11px] text-[#737783]">
                  <span>Updated {new Date(item.updatedAt).toLocaleDateString()}</span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyCode(
                        `${item.id}_full`,
                        `${item.title}\n${item.content}${item.codeSnippet ? `\n\n${item.codeSnippet}` : ''}`
                      )
                    }
                    className="font-semibold text-[#10806A] dark:text-[#34D399] hover:underline"
                  >
                    Copy Shareable Snippet
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Create / Edit Resource Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-xl bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="px-6 py-4 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                {editingId ? 'Edit Teaching Resource' : 'New Teaching Resource'}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="p-1.5 rounded-lg text-[#9EA1AA] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TeachingResourceCategory)}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  >
                    <option value="explanation">Concept Explanation</option>
                    <option value="notes">Study Notes</option>
                    <option value="code">Code Example</option>
                    <option value="resource">Academic Resource</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                    Subject
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  >
                    {SUBJECT_CATEGORIES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., BST Deletion 3-Case Guide"
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                    Topic *
                  </label>
                  <input
                    type="text"
                    required
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., Binary Search Trees"
                    className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                  Explanation / Notes *
                </label>
                <textarea
                  required
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write clear, step-by-step teaching notes..."
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB]">
                    Code Snippet (optional)
                  </label>
                  <select
                    value={codeLanguage}
                    onChange={(e) => setCodeLanguage(e.target.value)}
                    className="text-xs px-2 py-1 rounded-lg bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                  >
                    <option value="cpp">C++</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="sql">SQL</option>
                    <option value="javascript">JavaScript</option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  value={codeSnippet}
                  onChange={(e) => setCodeSnippet(e.target.value)}
                  placeholder="Optional reusable code snippet..."
                  className="w-full px-3 py-2 text-xs font-mono rounded-xl bg-[#16181D] text-[#EFEEE9] border border-[#262A33]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E323D] dark:text-[#D1D5DB] mb-1">
                  External Reference URL (optional)
                </label>
                <input
                  type="url"
                  value={resourceUrl}
                  onChange={(e) => setResourceUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E2E0D8] dark:border-[#262A33] flex justify-end gap-2 bg-[#F7F6F2] dark:bg-[#16181D]/60">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-[#575B66] dark:text-[#D1D5DB] hover:bg-[#E2E0D8]/60 dark:hover:bg-[#262A33]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#159C82] hover:bg-[#10806A] text-white"
              >
                {editingId ? 'Save Changes' : 'Add to Hub'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
