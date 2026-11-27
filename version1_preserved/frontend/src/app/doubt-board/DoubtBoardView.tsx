import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SUBJECT_CATEGORIES } from '@shared/constants';
import { Doubt, DoubtStatus } from '@shared/types';
import { formatRelativeTime } from '../../utils/date';
import {
  MessageSquare,
  Search,
  Plus,
  Clock,
  CheckCircle2,
  Filter,
  Eye,
  User,
  RotateCcw,
} from 'lucide-react';

export const DoubtBoardView: React.FC = () => {
  const { doubts, setCurrentView, setSelectedDoubtId } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [activeTab, setActiveTab] = useState<'all' | 'unanswered' | 'in_progress' | 'answered'>('all');

  const filteredDoubts = doubts.filter((d) => {
    // Search
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      d.title.toLowerCase().includes(q) ||
      d.subject.toLowerCase().includes(q) ||
      (d.topic && d.topic.toLowerCase().includes(q)) ||
      d.description.toLowerCase().includes(q);

    // Subject
    const matchesSubject = selectedSubject === 'All' || d.subject === selectedSubject;

    // Status Tab
    let matchesTab = true;
    if (activeTab === 'unanswered') matchesTab = d.status === 'open' && d.responses.length === 0;
    else if (activeTab === 'in_progress') matchesTab = d.status === 'in_progress';
    else if (activeTab === 'answered') matchesTab = d.status === 'answered' || d.status === 'resolved';

    return matchesSearch && matchesSubject && matchesTab;
  });

  const getStatusBadge = (status: DoubtStatus) => {
    switch (status) {
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-200 dark:border-amber-900">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            In Progress
          </span>
        );
      case 'answered':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Answered
          </span>
        );
      case 'resolved':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-700">
            Resolved
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-900">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Open
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Doubt Board
            </h1>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              {filteredDoubts.length} Questions
            </span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
            Explore questions from your peers, volunteer explanations, or find answers to related concepts.
          </p>
        </div>

        <button
          onClick={() => setCurrentView('ask-doubt')}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Ask a Doubt</span>
        </button>
      </div>

      {/* Filter & Search Bar (Screen 9) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3 animate-fadeInUp">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Tab buttons */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl dark:bg-slate-800">
            {[
              { id: 'all', label: 'All Doubts' },
              { id: 'unanswered', label: 'Unanswered' },
              { id: 'in_progress', label: 'In Progress' },
              { id: 'answered', label: 'Answered' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Subject Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-bold">Subject:</span>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {SUBJECT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions by keyword, topic or description (e.g. BST deletion, Normalization, TCP)..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-10 pr-4 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Doubts List (Screen 9 cards) */}
      <div className="space-y-3">
        {filteredDoubts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-800">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
              No questions found.
            </p>
            <p className="text-xs text-slate-500 mt-1 mb-4">Try clearing your search query or filters.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSubject('All');
                setActiveTab('all');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>
        ) : (
          filteredDoubts.map((doubt, idx) => (
            <div
              key={doubt.id}
              onClick={() => {
                setSelectedDoubtId(doubt.id);
                setCurrentView('doubt-detail');
              }}
              style={{ animationDelay: `${Math.min(idx, 8) * 50}ms` }}
              className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-brand-500/50 hover:shadow-md hover-lift dark:border-slate-800 dark:bg-slate-900 animate-slideUp"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1.5 flex-1 pr-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-900">
                      {doubt.subject}
                    </span>
                    {doubt.topic && (
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {doubt.topic}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-brand-400">
                    {doubt.title}
                  </h3>

                  <p className="text-xs font-normal text-slate-600 dark:text-slate-400 line-clamp-1">
                    {doubt.whereStuck || doubt.description}
                  </p>
                </div>

                {/* Right metadata */}
                <div className="flex items-center justify-between sm:justify-end gap-3 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                  <div className="flex flex-col items-start sm:items-end gap-1">
                    {getStatusBadge(doubt.status)}
                    <div className="flex items-center gap-2 text-[10px] font-medium text-slate-500">
                      <span>{doubt.responses.length} response{doubt.responses.length === 1 ? '' : 's'}</span>
                      <span>•</span>
                      <span>{formatRelativeTime(doubt.createdAt)}</span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDoubtId(doubt.id);
                      setCurrentView('doubt-detail');
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 group-hover:bg-brand-600 group-hover:text-white group-hover:border-transparent dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition-colors"
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
