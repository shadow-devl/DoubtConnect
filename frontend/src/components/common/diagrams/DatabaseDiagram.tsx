import React, { useState } from 'react';
import { UniversalDiagramData } from './diagramParser';
import { Database, Filter, Check, AlertTriangle } from 'lucide-react';

interface DatabaseDiagramProps {
  data: UniversalDiagramData;
}

export const DatabaseDiagram: React.FC<DatabaseDiagramProps> = ({ data }) => {
  const [joinType, setJoinType] = useState<'left' | 'inner' | 'right' | 'full'>('left');

  return (
    <div className="space-y-4">
      {/* Interactive Join Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span className="font-semibold text-slate-400 mr-1 flex items-center gap-1">
            <Database className="w-3.5 h-3.5 text-sky-400" /> Join Type:
          </span>
          {[
            { id: 'left', label: 'LEFT JOIN', desc: 'All from Table A + matches from B' },
            { id: 'inner', label: 'INNER JOIN', desc: 'Only matching rows in both' },
            { id: 'right', label: 'RIGHT JOIN', desc: 'All from Table B + matches from A' },
            { id: 'full', label: 'FULL OUTER', desc: 'Everything from both tables' },
          ].map((j) => (
            <button
              key={j.id}
              onClick={() => setJoinType(j.id as any)}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                joinType === j.id
                  ? 'bg-sky-600 text-white font-bold shadow-md shadow-sky-500/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {j.label}
            </button>
          ))}
        </div>

        <span className="text-[11px] font-mono text-sky-400 bg-sky-950/80 px-2 py-0.5 rounded border border-sky-800">
          SELECT * FROM Students A {joinType.toUpperCase()} JOIN Enrollments B
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: SVG Venn Diagram with Color-Coded Shading */}
        <div className="lg:col-span-7 rounded-2xl bg-[#090D18] border border-slate-800 p-6 flex flex-col items-center justify-center min-h-[300px]">
          <svg viewBox="0 0 420 220" className="w-full max-w-[420px] h-auto select-none">
            <defs>
              <clipPath id="clip-circle-a">
                <circle cx="160" cy="110" r="85" />
              </clipPath>
              <clipPath id="clip-circle-b">
                <circle cx="260" cy="110" r="85" />
              </clipPath>
            </defs>

            {/* Shading based on selected join type */}
            {/* Table A Only Shading */}
            {(joinType === 'left' || joinType === 'full') && (
              <circle
                cx="160"
                cy="110"
                r="85"
                fill="#0284C7"
                fillOpacity="0.45"
              />
            )}

            {/* Table B Only Shading */}
            {(joinType === 'right' || joinType === 'full') && (
              <circle
                cx="260"
                cy="110"
                r="85"
                fill="#9333EA"
                fillOpacity="0.45"
              />
            )}

            {/* Intersection Shading (A AND B) */}
            {(joinType === 'inner' || joinType === 'left' || joinType === 'right' || joinType === 'full') && (
              <circle
                cx="160"
                cy="110"
                r="85"
                fill="#10B981"
                fillOpacity="0.65"
                clipPath="url(#clip-circle-b)"
              />
            )}

            {/* Circle A Outline (Table A) */}
            <circle
              cx="160"
              cy="110"
              r="85"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3"
            />
            <text x="115" y="80" fill="#E0F2FE" fontSize="13" fontWeight="bold">
              Students (A)
            </text>
            <text x="100" y="115" fill="#BAE6FD" fontSize="10">
              Aarav (ID 1)
            </text>
            <text x="100" y="132" fill="#BAE6FD" fontSize="10">
              Neha (ID 4) [No B]
            </text>

            {/* Circle B Outline (Table B) */}
            <circle
              cx="260"
              cy="110"
              r="85"
              fill="none"
              stroke="#C084FC"
              strokeWidth="3"
            />
            <text x="270" y="80" fill="#F3E8FF" fontSize="13" fontWeight="bold">
              Enrollments (B)
            </text>
            <text x="275" y="115" fill="#E9D5FF" fontSize="10">
              Course: CS201
            </text>
            <text x="275" y="132" fill="#E9D5FF" fontSize="10">
              Course: CS301
            </text>

            {/* Intersection Label */}
            <text x="210" y="105" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">
              MATCH (A=B)
            </text>
            <text x="210" y="122" textAnchor="middle" fill="#A7F3D0" fontSize="9" fontWeight="bold">
              IDs 1, 2, 3
            </text>
          </svg>

          {/* Shading Legend */}
          <div className="flex items-center gap-4 text-[11px] text-slate-300 pt-2 border-t border-slate-800/80 w-full justify-center">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Matched Pairs (Green)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              <span>Preserved Left Rows</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
              <span>Preserved Right Rows</span>
            </span>
          </div>
        </div>

        {/* Right: The SQL Roadblock Answer */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="pb-2 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Query Behavior Explanation
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300">
                {joinType.toUpperCase()}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 space-y-2 text-xs">
              <h4 className="font-bold text-sky-400">
                {joinType === 'left' && 'Why LEFT JOIN preserves Neha (ID 4):'}
                {joinType === 'inner' && 'Why INNER JOIN drops Neha (ID 4):'}
                {joinType === 'right' && 'Why RIGHT JOIN preserves unassigned courses:'}
                {joinType === 'full' && 'Why FULL OUTER JOIN shows everything:'}
              </h4>
              <p className="text-slate-200 leading-relaxed text-[11px]">
                {joinType === 'left' &&
                  'In a LEFT JOIN, every row from Table A is guaranteed to appear. When there is no match in Table B (Enrollments), the Table B columns are padded with NULL.'}
                {joinType === 'inner' &&
                  'INNER JOIN strictly requires the join predicate (A.id = B.student_id) to evaluate to TRUE. Rows with no match (like Neha) are excluded.'}
                {joinType === 'right' &&
                  'RIGHT JOIN guarantees every row from Table B appears. Any enrollment without an active student is kept with Table A columns padded with NULL.'}
                {joinType === 'full' &&
                  'FULL OUTER JOIN combines both LEFT and RIGHT joins. Unmatched rows on either side receive NULL values.'}
              </p>
            </div>

            {/* Pitfall Alert */}
            <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-800/60 text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-300 block">The WHERE Clause Gotcha:</span>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Writing <code className="text-amber-400 font-mono">WHERE B.course = 'CS201'</code> immediately drops NULL rows, turning your LEFT JOIN into an INNER JOIN!
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-2 flex items-center justify-between text-xs">
            <span className="text-slate-400">Result Row Count:</span>
            <span className="font-mono font-bold text-emerald-400">
              {joinType === 'left' ? '4 Rows (1 with NULL)' : joinType === 'inner' ? '3 Rows' : '4 Rows'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
