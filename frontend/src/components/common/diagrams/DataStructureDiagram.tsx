import React, { useState } from 'react';
import { UniversalDiagramData } from './diagramParser';
import { Layers, ArrowRight, ArrowLeft, RefreshCw, CheckCircle2 } from 'lucide-react';

interface DataStructureDiagramProps {
  data: UniversalDiagramData;
}

export const DataStructureDiagram: React.FC<DataStructureDiagramProps> = ({ data }) => {
  const [arrayStep, setArrayStep] = useState(1);
  const isStackQueue = data.type === 'stack_queue';

  // Dynamic Array States for Reverse / Two Pointers
  const arrayStates = [
    {
      step: 1,
      elements: [
        { index: 0, val: 10, low: true, high: false, swapped: false },
        { index: 1, val: 20, low: false, high: false, swapped: false },
        { index: 2, val: 30, low: false, high: false, swapped: false },
        { index: 3, val: 40, low: false, high: false, swapped: false },
        { index: 4, val: 50, low: false, high: true, swapped: false },
      ],
      desc: 'Initial Pointers: low = index 0 (10), high = index 4 (50). Swap arr[low] and arr[high].',
    },
    {
      step: 2,
      elements: [
        { index: 0, val: 50, low: false, high: false, swapped: true },
        { index: 1, val: 20, low: true, high: false, swapped: false },
        { index: 2, val: 30, low: false, high: false, swapped: false },
        { index: 3, val: 40, low: false, high: true, swapped: false },
        { index: 4, val: 10, low: false, high: false, swapped: true },
      ],
      desc: 'Second Swap: low moved to index 1 (20), high moved to index 3 (40). Swap them.',
    },
    {
      step: 3,
      elements: [
        { index: 0, val: 50, low: false, high: false, swapped: true },
        { index: 1, val: 40, low: false, high: false, swapped: true },
        { index: 2, val: 30, low: true, high: true, swapped: true },
        { index: 3, val: 20, low: false, high: false, swapped: true },
        { index: 4, val: 10, low: false, high: false, swapped: true },
      ],
      desc: 'Terminating Condition: low == high (index 2). Array is completely reversed!',
    },
  ];

  const currentArrayState = arrayStates[arrayStep - 1] || arrayStates[0];

  if (isStackQueue) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <span className="font-semibold text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            Stack (LIFO) vs Queue (FIFO) Execution Memory
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-800">
            Call Stack / Execution Frames
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Stack (Vertical Canister) */}
          <div className="rounded-2xl bg-[#090D18] border border-slate-800 p-4 flex flex-col items-center">
            <h4 className="text-xs font-bold text-amber-400 mb-3 uppercase tracking-wider">
              Call Stack (LIFO: Last-In, First-Out)
            </h4>
            <div className="w-48 border-b-4 border-l-4 border-r-4 border-amber-500/80 rounded-b-2xl p-2 space-y-2 bg-slate-950/80 min-h-[160px] flex flex-col-reverse justify-start">
              <div className="p-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-mono font-bold text-center border border-slate-700">
                Frame 1: main()
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-mono font-bold text-center border border-slate-700">
                Frame 2: compute()
              </div>
              <div className="p-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-xs font-mono font-bold text-center shadow-lg shadow-amber-500/20">
                Frame 3: helper() [TOP]
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3 text-[11px] text-amber-300 font-semibold">
              <span>Push &darr; (Add)</span>
              <span>&bull;</span>
              <span>Pop &uarr; (Remove from Top)</span>
            </div>
          </div>

          {/* Queue (Horizontal Tube) */}
          <div className="rounded-2xl bg-[#090D18] border border-slate-800 p-4 flex flex-col items-center justify-between">
            <h4 className="text-xs font-bold text-cyan-400 mb-3 uppercase tracking-wider">
              Task Queue (FIFO: First-In, First-Out)
            </h4>
            <div className="w-full flex items-center justify-center gap-2 py-6">
              <div className="flex items-center gap-1.5 p-2 rounded-2xl bg-slate-950 border border-cyan-800/80 overflow-x-auto">
                <span className="text-[10px] font-bold text-cyan-400 px-1">FRONT &rarr;</span>
                <div className="px-3 py-2 rounded-xl bg-cyan-600 text-white font-mono font-bold text-xs">
                  Job A (Next)
                </div>
                <div className="px-3 py-2 rounded-xl bg-slate-800 text-slate-300 font-mono text-xs">
                  Job B
                </div>
                <div className="px-3 py-2 rounded-xl bg-slate-800 text-slate-300 font-mono text-xs">
                  Job C
                </div>
                <span className="text-[10px] font-bold text-cyan-400 px-1">&larr; REAR</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 text-center">
              Items enter at REAR (Enqueue) and leave at FRONT (Dequeue) in exact arrival order.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Array Reversal Step Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-slate-400 mr-1 flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5 text-emerald-400" /> Array Reversal Walkthrough:
          </span>
          {[1, 2, 3].map((st) => (
            <button
              key={st}
              onClick={() => setArrayStep(st)}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                arrayStep === st
                  ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-500/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Step {st}
            </button>
          ))}
        </div>

        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
          In-Place O(N) Two-Pointer Algorithm
        </span>
      </div>

      {/* Main Vector Array Canvas */}
      <div className="rounded-2xl bg-[#080D1A] border border-slate-800 p-6 flex flex-col items-center justify-center min-h-[220px]">
        {/* Index Labels Above Cells */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-2">
          {currentArrayState.elements.map((el) => (
            <div key={el.index} className="w-12 sm:w-16 text-center">
              <span className="text-[10px] font-mono font-bold text-slate-400 px-1.5 py-0.5 rounded bg-slate-800">
                [{el.index}]
              </span>
            </div>
          ))}
        </div>

        {/* Array Cells */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          {currentArrayState.elements.map((el) => {
            const isPointer = el.low || el.high;
            return (
              <div
                key={el.index}
                className={`w-12 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center font-mono text-base sm:text-lg font-bold border-2 transition-all select-none shadow-md ${
                  isPointer
                    ? 'bg-gradient-to-br from-amber-500 to-orange-600 border-amber-300 text-slate-950 scale-105 shadow-amber-500/30'
                    : el.swapped
                    ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-emerald-500/20'
                    : 'bg-slate-900 border-slate-700 text-white'
                }`}
              >
                {el.val}
              </div>
            );
          })}
        </div>

        {/* Pointers Below Cells */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-2 h-7">
          {currentArrayState.elements.map((el) => (
            <div key={el.index} className="w-12 sm:w-16 text-center">
              {el.low && el.high ? (
                <span className="text-[10px] font-bold text-amber-400 flex items-center justify-center">
                  &uarr; low &amp; high
                </span>
              ) : el.low ? (
                <span className="text-[10px] font-bold text-amber-400 flex items-center justify-center">
                  &uarr; low
                </span>
              ) : el.high ? (
                <span className="text-[10px] font-bold text-amber-400 flex items-center justify-center">
                  &uarr; high
                </span>
              ) : el.swapped ? (
                <span className="text-[9px] text-emerald-400 flex items-center justify-center gap-0.5">
                  <CheckCircle2 className="w-2.5 h-2.5" /> Done
                </span>
              ) : null}
            </div>
          ))}
        </div>

        {/* Step Explanation Banner */}
        <div className="mt-4 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-200 text-center max-w-lg">
          <span className="font-bold text-emerald-400">Step {arrayStep}: </span>
          {currentArrayState.desc}
        </div>
      </div>
    </div>
  );
};
