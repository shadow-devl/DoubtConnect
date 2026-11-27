import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatRelativeTime } from '../../utils/date';
import { DoubtStatus } from '@shared/types';
import {
  HelpCircle,
  Clock,
  MessageSquare,
  ChevronRight,
  Plus,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

export const MyDoubtsView: React.FC = () => {
  const { doubts, setCurrentView, setSelectedDoubtId } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | DoubtStatus>('all');

  // Filter only student's own doubts for My Doubts page
  const studentDoubts = doubts.filter((d) => d.authorId === 'usr_student_aarav');

  const filteredDoubts = studentDoubts.filter((d) => {
    if (activeTab === 'all') return true;
    return d.status === activeTab;
  });

  const getStatusBadge = (status: DoubtStatus) => {
    switch (status) {
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-200 dark:border-amber-900">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            In Progress
          </span>
        );
      case 'answered':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Answered
          </span>
        );
      case 'resolved':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            Resolved
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-900">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Open
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            My Doubts & Tracking
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
            Track the status of your submitted coursework questions and get back to peer explanations anytime.
          </p>
        </div>

        <button
          onClick={() => setCurrentView('ask-doubt')}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Ask a New Doubt</span>
        </button>
      </div>

      {/* Filter Tabs (matching Screen 8) */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800">
        {[
          { key: 'all', label: 'All' },
          { key: 'open', label: 'Open' },
          { key: 'in_progress', label: 'In Progress' },
          { key: 'answered', label: 'Answered' },
          { key: 'resolved', label: 'Resolved' },
        ].map((tab) => {
          const count = studentDoubts.filter((d) => tab.key === 'all' || d.status === tab.key).length;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`pb-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === tab.key
                  ? 'border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-300'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Doubts List */}
      <div className="space-y-3">
        {filteredDoubts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-800">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
              No questions found in this category.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Need assistance on Question Three? Submit your question now to match available helpers.
            </p>
          </div>
        ) : (
          filteredDoubts.map((doubt, idx) => (
            <div
              key={doubt.id}
              onClick={() => {
                setSelectedDoubtId(doubt.id);
                setCurrentView('doubt-detail');
              }}
              style={{ animationDelay: `${Math.min(idx, 8) * 55}ms` }}
              className="group flex cursor-pointer flex-col sm:flex-row sm:items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-brand-500/50 hover:shadow-md hover-lift dark:border-slate-800 dark:bg-slate-900 gap-3 animate-slideUp"
            >
              <div className="space-y-1.5 flex-1 pr-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-900">
                    {doubt.subject}
                  </span>
                  {doubt.topic && (
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {doubt.topic}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-brand-400">
                    {doubt.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                  {doubt.whereStuck || doubt.description}
                </p>
              </div>

              {/* Status and View Action */}
              <div className="flex items-center justify-between sm:justify-end gap-4 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                <div className="flex flex-col items-start sm:items-end gap-1">
                  {getStatusBadge(doubt.status)}
                  <span className="text-[10px] font-medium text-slate-500">
                    Updated {formatRelativeTime(doubt.updatedAt)} • {doubt.responses.length} response{doubt.responses.length === 1 ? '' : 's'}
                  </span>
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
          ))
        )}
      </div>
    </div>
  );
};
