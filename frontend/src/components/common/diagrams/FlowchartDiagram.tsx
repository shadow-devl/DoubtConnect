import React, { useState } from 'react';
import { UniversalDiagramData, FlowStep } from './diagramParser';
import { ArrowDown, Cpu, Activity, Clock, PlayCircle } from 'lucide-react';

interface FlowchartDiagramProps {
  data: UniversalDiagramData;
}

export const FlowchartDiagram: React.FC<FlowchartDiagramProps> = ({ data }) => {
  const steps: FlowStep[] = data.flowData?.steps || [
    { id: 'st_1', title: 'New Process Created', description: 'PCB allocated in memory with priority and burst time.', type: 'start', status: 'completed' },
    { id: 'st_2', title: 'Admitted to Ready Queue', description: 'Queued according to scheduling criteria (SRTF / SJF).', type: 'process', status: 'completed' },
    { id: 'st_3', title: 'Shortest Remaining Time Check', description: 'Does newly arrived process have remaining time < current process?', type: 'decision', status: 'active', branchLabel: 'Preemption?' },
    { id: 'st_4', title: 'CPU Execution (Running)', description: 'Context switch switches registers and executes instructions.', type: 'process', status: 'pending' },
    { id: 'st_5', title: 'Process Terminated', description: 'Output written, memory frames and file descriptors freed.', type: 'end', status: 'pending' }
  ];

  const [activeStepId, setActiveStepId] = useState<string>('st_3');

  return (
    <div className="space-y-4">
      {/* OS & Algorithm Flow Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-slate-400 mr-1 flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" /> Process Pipeline:
          </span>
          <span className="text-slate-300 font-medium">SRTF Scheduling &amp; Preemption Cycle</span>
        </div>

        <div className="flex items-center gap-1">
          <span className="px-2 py-0.5 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-800 text-[10px] font-bold flex items-center gap-1">
            <Clock className="w-3 h-3" /> Preemptive SJF
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Visual Pipeline */}
        <div className="lg:col-span-8 rounded-2xl bg-[#0B0F19] border border-slate-800 p-6 flex flex-col items-center justify-center min-h-[320px]">
          <div className="w-full max-w-md space-y-3">
            {steps.map((st, idx) => {
              const isActive = activeStepId === st.id;
              const isDecision = st.type === 'decision';

              return (
                <React.Fragment key={st.id}>
                  {/* Step Card */}
                  <div
                    onClick={() => setActiveStepId(st.id)}
                    className={`cursor-pointer rounded-xl p-3.5 border transition-all select-none ${
                      isActive
                        ? isDecision
                          ? 'bg-amber-950/70 border-amber-500 shadow-lg shadow-amber-500/10 ring-1 ring-amber-400'
                          : 'bg-indigo-950/80 border-indigo-500 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-400'
                        : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center ${
                            isActive
                              ? isDecision
                                ? 'bg-amber-500 text-slate-950'
                                : 'bg-indigo-500 text-white'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div>
                          <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                            {st.title}
                            {isDecision && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-900/60 text-amber-300 font-normal">
                                Decision
                              </span>
                            )}
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-0.5">{st.description}</p>
                        </div>
                      </div>

                      {st.branchLabel && (
                        <span className="text-[10px] font-mono font-bold text-amber-400 px-2 py-0.5 rounded bg-amber-950/60 border border-amber-800">
                          {st.branchLabel}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Flow Arrow */}
                  {idx < steps.length - 1 && (
                    <div className="flex items-center justify-center py-0.5">
                      <div className="flex flex-col items-center">
                        <div className="w-0.5 h-3 bg-slate-700" />
                        <ArrowDown className="w-4 h-4 text-indigo-400 -mt-1" />
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Right: Gantt Chart & Details */}
        <div className="lg:col-span-4 rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="pb-2 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-indigo-400" />
                Execution Timeline
              </span>
              <span className="text-[10px] text-emerald-400 font-mono">Quantum: N/A</span>
            </div>

            {/* Simulated Gantt Chart */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Gantt Chart (Arrival Order):
              </span>
              <div className="rounded-xl bg-slate-950 p-2 border border-slate-800">
                <div className="grid grid-cols-12 gap-1 text-center font-mono text-[10px] font-bold">
                  <div className="col-span-3 p-2 rounded-lg bg-indigo-600 text-white">
                    P1 (4ms)
                  </div>
                  <div className="col-span-4 p-2 rounded-lg bg-emerald-600 text-white">
                    P2 (Preempted)
                  </div>
                  <div className="col-span-5 p-2 rounded-lg bg-purple-600 text-white">
                    P3 (Done)
                  </div>
                </div>
                <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1 px-1">
                  <span>0ms</span>
                  <span>4ms</span>
                  <span>8ms</span>
                  <span>14ms</span>
                </div>
              </div>
            </div>

            {/* Waiting Time Math */}
            <div className="rounded-xl bg-slate-800/80 p-3 border border-slate-700/80 space-y-1.5 text-xs">
              <span className="font-bold text-slate-200 block">Average Waiting Time:</span>
              <p className="font-mono text-emerald-400 font-bold">
                (Wait_P1 + Wait_P2 + Wait_P3) / 3 = 3.67 ms
              </p>
              <p className="text-[11px] text-slate-300">
                Shortest Remaining Time First minimizes average waiting time across all scheduling algorithms.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-3 text-center">
            <span className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
              <PlayCircle className="w-3.5 h-3.5 text-indigo-400" />
              Click any step above to inspect its dispatch stage
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
