import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { SUBJECT_CATEGORIES } from '@shared/constants';
import { DoubtStatus } from '@shared/types';
import { formatRelativeTime } from '../../utils/date';
import { Search, RotateCcw, MessageSquare } from 'lucide-react';

export const DoubtBoardView: React.FC = () => {
  const { doubts, setCurrentView, setSelectedDoubtId, globalSearchQuery, setGlobalSearchQuery } = useApp();

  const [searchQuery, setSearchQuery] = useState(globalSearchQuery);
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [activeTab, setActiveTab] = useState<'all' | 'unanswered' | 'in_progress' | 'answered'>('all');

  useEffect(() => {
    if (globalSearchQuery) {
      setSearchQuery(globalSearchQuery);
    }
  }, [globalSearchQuery]);

  const filteredDoubts = doubts.filter((d) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      d.title.toLowerCase().includes(q) ||
      d.subject.toLowerCase().includes(q) ||
      (d.topic && d.topic.toLowerCase().includes(q)) ||
      d.description.toLowerCase().includes(q);

    const matchesSubject = selectedSubject === 'All' || d.subject === selectedSubject;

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
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF5E6] px-2.5 py-0.5 text-[10px] font-bold text-[#966418] dark:bg-[#3B2508] dark:text-[#EEB85C]">
            In Progress
          </span>
        );
      case 'answered':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF9F6] px-2.5 py-0.5 text-[10px] font-bold text-[#11826C] dark:bg-[#0B5346] dark:text-[#A3E4D7]">
            Answered
          </span>
        );
      case 'resolved':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EFEEE9] px-2.5 py-0.5 text-[10px] font-bold text-[#3E424D] dark:bg-[#262A33] dark:text-[#D1D5DB]">
            Resolved
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FBEFEF] px-2.5 py-0.5 text-[10px] font-bold text-[#9E3439] dark:bg-[#3D1315] dark:text-[#EBB0B2]">
            Open
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#20232B] dark:text-[#F2F3F5]">
            Learning Hub
          </h1>
          <span className="rounded-full bg-[#EFEEE9] px-2.5 py-0.5 text-xs font-bold text-[#3E424D] dark:bg-[#262A33] dark:text-[#D1D5DB]">
            {filteredDoubts.length} questions
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#737783] dark:text-[#9CA3AF] mt-1">
          Browse public coursework questions, inspect peer explanations, or contribute an answer.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2E323D] dark:bg-[#1E2128] space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F7F6F2] p-1 rounded-xl dark:bg-[#262A33]">
            {[
              { id: 'all', label: 'All' },
              { id: 'unanswered', label: 'Open' },
              { id: 'in_progress', label: 'In Progress' },
              { id: 'answered', label: 'Answered / Resolved' },
            ].map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-[#20232B] shadow-sm dark:bg-[#1E2128] dark:text-white'
                    : 'text-[#737783] hover:text-[#20232B] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="board-subject" className="text-xs text-[#737783] font-bold">
              Subject:
            </label>
            <select
              id="board-subject"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] px-3 py-1.5 text-xs font-bold text-[#20232B] focus:border-[#6554D9] focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
            >
              {SUBJECT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#737783]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search doubts by keyword, topic, or description..."
            className="w-full rounded-xl border border-[#E2E0D8] bg-[#F7F6F2] py-2 pl-10 pr-4 text-xs font-medium text-[#20232B] placeholder-[#9EA1AA] focus:border-[#6554D9] focus:bg-white focus:outline-none dark:border-[#2E323D] dark:bg-[#262A33] dark:text-[#F2F3F5]"
          />
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {filteredDoubts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CECBC0] bg-white p-12 text-center dark:border-[#2E323D] dark:bg-[#1E2128] space-y-3">
            <p className="text-sm font-bold text-[#20232B] dark:text-[#F2F3F5]">
              No matching questions on the board
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setGlobalSearchQuery('');
                setSelectedSubject('All');
                setActiveTab('all');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6554D9] px-4 py-2 text-xs font-bold text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Filters</span>
            </button>
          </div>
        ) : (
          filteredDoubts.map((doubt) => (
            <div
              key={doubt.id}
              onClick={() => {
                setSelectedDoubtId(doubt.id);
                setCurrentView('doubt-detail');
              }}
              className="group cursor-pointer rounded-2xl border border-[#E2E0D8] bg-white p-4 sm:p-5 hover:border-[#6554D9]/50 transition-colors dark:border-[#2E323D] dark:bg-[#1E2128]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#F4F2FD] px-2 py-0.5 text-[10px] font-bold text-[#6554D9] dark:bg-[#302674] dark:text-[#D5CDF7]">
                      {doubt.subject}
                    </span>
                    {doubt.topic && (
                      <span className="rounded-md bg-[#EFEEE9] px-2 py-0.5 text-[10px] font-medium text-[#3E424D] dark:bg-[#262A33] dark:text-[#D1D5DB]">
                        {doubt.topic}
                      </span>
                    )}
                    <span className="text-[11px] text-[#737783]">
                      {doubt.isAnonymous ? 'Anonymous' : doubt.authorName}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#20232B] group-hover:text-[#6554D9] dark:text-[#F2F3F5] dark:group-hover:text-[#907EE7]">
                    {doubt.title}
                  </h3>

                  <p className="text-xs text-[#575B66] dark:text-[#9CA3AF] line-clamp-1">
                    {doubt.whereStuck || doubt.description}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#EFEEE9] dark:border-[#2E323D]">
                  <div className="flex flex-col items-start sm:items-end gap-1">
                    {getStatusBadge(doubt.status)}
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#737783]">
                      <MessageSquare className="w-3 h-3" />
                      {doubt.responses.length} response{doubt.responses.length === 1 ? '' : 's'} &bull;{' '}
                      {formatRelativeTime(doubt.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
