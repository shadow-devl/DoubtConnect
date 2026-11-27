import React, { useState } from 'react';
import { UniversalDiagramData } from './diagramParser';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Server, Laptop } from 'lucide-react';

interface NetworkDiagramProps {
  data: UniversalDiagramData;
}

export const NetworkDiagram: React.FC<NetworkDiagramProps> = ({ data }) => {
  const [activePacketIndex, setActivePacketIndex] = useState(0);

  const steps = data.networkData?.steps || [
    {
      from: 'client',
      to: 'server',
      packet: 'Step 1: SYN Packet',
      flags: 'SYN = 1, ACK = 0',
      seqAck: 'Seq = 100',
      description: 'Client generates an Initial Sequence Number (ISN=100) and asks to synchronize.',
      color: 'cyan',
    },
    {
      from: 'server',
      to: 'client',
      packet: 'Step 2: SYN + ACK Packet',
      flags: 'SYN = 1, ACK = 1',
      seqAck: 'Seq = 300, Ack = 101',
      description: 'Server generates its own ISN (300) and confirms receipt of client Seq (100+1).',
      color: 'emerald',
    },
    {
      from: 'client',
      to: 'server',
      packet: 'Step 3: ACK Packet',
      flags: 'ACK = 1, SYN = 0',
      seqAck: 'Seq = 101, Ack = 301',
      description: 'Client confirms server ISN (300+1). Connection transitions to ESTABLISHED state.',
      color: 'purple',
    },
  ];

  const currentPacket = steps[activePacketIndex] || steps[0];

  return (
    <div className="space-y-4">
      {/* Handshake Phase Navigator */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-slate-400 mr-1 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-400" /> Protocol Steps:
          </span>
          {steps.map((st, idx) => (
            <button
              key={idx}
              onClick={() => setActivePacketIndex(idx)}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                activePacketIndex === idx
                  ? 'bg-cyan-600 text-white font-bold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Packet {idx + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-emerald-950/80 text-emerald-400 border border-emerald-800/80 text-[10px] font-bold flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            Reliable Byte Stream
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Interactive Vector Handshake Timeline */}
        <div className="lg:col-span-8 rounded-2xl bg-[#080D1A] border border-slate-800 p-5 relative overflow-hidden flex flex-col justify-between min-h-[340px]">
          {/* Host Headers */}
          <div className="flex items-center justify-between px-6 pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-cyan-950/80 border border-cyan-800/80 text-cyan-400">
                <Laptop className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Client (Student)</h4>
                <p className="text-[10px] font-mono text-cyan-400">Port: 52140</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="text-right">
                <h4 className="text-xs font-bold text-white">Server (Video / App)</h4>
                <p className="text-[10px] font-mono text-purple-400">Port: 443 (HTTPS)</p>
              </div>
              <div className="p-2 rounded-xl bg-purple-950/80 border border-purple-800/80 text-purple-400">
                <Server className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* SVG Diagram Canvas */}
          <div className="relative py-4 flex-1 flex items-center justify-center">
            <svg viewBox="0 0 500 220" className="w-full max-w-[500px] h-auto select-none">
              <defs>
                <marker id="arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#06B6D4" />
                </marker>
                <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#10B981" />
                </marker>
                <marker id="arrow-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#A855F7" />
                </marker>
              </defs>

              {/* Client Vertical Timeline Bar */}
              <line x1="60" y1="10" x2="60" y2="210" stroke="#0E7490" strokeWidth="3" strokeDasharray="4 2" />
              <circle cx="60" cy="15" r="4" fill="#06B6D4" />
              <circle cx="60" cy="205" r="4" fill="#06B6D4" />

              {/* Server Vertical Timeline Bar */}
              <line x1="440" y1="10" x2="440" y2="210" stroke="#7E22CE" strokeWidth="3" strokeDasharray="4 2" />
              <circle cx="440" cy="15" r="4" fill="#A855F7" />
              <circle cx="440" cy="205" r="4" fill="#A855F7" />

              {/* STEP 1: SYN (Client to Server) */}
              <g
                className="cursor-pointer transition-opacity"
                opacity={activePacketIndex === 0 ? 1 : 0.6}
                onClick={() => setActivePacketIndex(0)}
              >
                <line
                  x1="65"
                  y1="40"
                  x2="430"
                  y2="75"
                  stroke="#06B6D4"
                  strokeWidth={activePacketIndex === 0 ? '3.5' : '2'}
                  markerEnd="url(#arrow-cyan)"
                />
                <rect x="180" y="35" width="140" height="26" rx="6" fill="#083344" stroke="#06B6D4" strokeWidth="1.5" />
                <text x="250" y="52" fill="#E0F2FE" fontSize="11" fontWeight="bold" textAnchor="middle">
                  1. SYN (Seq = 100)
                </text>
              </g>

              {/* STEP 2: SYN-ACK (Server to Client) */}
              <g
                className="cursor-pointer transition-opacity"
                opacity={activePacketIndex === 1 ? 1 : 0.6}
                onClick={() => setActivePacketIndex(1)}
              >
                <line
                  x1="435"
                  y1="95"
                  x2="70"
                  y2="135"
                  stroke="#10B981"
                  strokeWidth={activePacketIndex === 1 ? '3.5' : '2'}
                  markerEnd="url(#arrow-emerald)"
                />
                <rect x="160" y="95" width="180" height="26" rx="6" fill="#064E3B" stroke="#10B981" strokeWidth="1.5" />
                <text x="250" y="112" fill="#D1FAE5" fontSize="11" fontWeight="bold" textAnchor="middle">
                  2. SYN + ACK (Seq=300, Ack=101)
                </text>
              </g>

              {/* STEP 3: ACK (Client to Server) */}
              <g
                className="cursor-pointer transition-opacity"
                opacity={activePacketIndex === 2 ? 1 : 0.6}
                onClick={() => setActivePacketIndex(2)}
              >
                <line
                  x1="65"
                  y1="155"
                  x2="430"
                  y2="190"
                  stroke="#A855F7"
                  strokeWidth={activePacketIndex === 2 ? '3.5' : '2'}
                  markerEnd="url(#arrow-purple)"
                />
                <rect x="175" y="155" width="150" height="26" rx="6" fill="#3B0764" stroke="#A855F7" strokeWidth="1.5" />
                <text x="250" y="172" fill="#F3E8FF" fontSize="11" fontWeight="bold" textAnchor="middle">
                  3. ACK (Ack = 301)
                </text>
              </g>
            </svg>
          </div>

          {/* Connection Status Banner */}
          <div className="mt-2 p-2 rounded-xl bg-emerald-950/60 border border-emerald-800/80 flex items-center justify-between text-xs text-emerald-300">
            <span className="font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              State: {activePacketIndex === 2 ? 'ESTABLISHED (Bidirectional Stream)' : 'SYN_SENT / SYN_RECEIVED'}
            </span>
            <span className="font-mono text-[11px] text-emerald-400">RTT ~ 14ms</span>
          </div>
        </div>

        {/* Right: Packet Inspector Card */}
        <div className="lg:col-span-4 rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="pb-2 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Packet Inspector</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-900/60 text-cyan-300">
                Segment {activePacketIndex + 1}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 space-y-2">
              <h4 className="text-xs font-bold text-cyan-400">{currentPacket.packet}</h4>
              <p className="text-xs text-slate-200 leading-relaxed">{currentPacket.description}</p>
            </div>

            {/* Header Fields Breakdown */}
            <div className="space-y-2 pt-1 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-800">
                <span className="text-slate-400">Control Flags:</span>
                <span className="font-mono font-bold text-emerald-400">{currentPacket.flags}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-800">
                <span className="text-slate-400">Seq / Ack Numbers:</span>
                <span className="font-mono font-bold text-cyan-300">{currentPacket.seqAck}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-800">
                <span className="text-slate-400">Direction:</span>
                <span className="font-semibold text-white capitalize">{currentPacket.from} &rarr; {currentPacket.to}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-3 flex items-center justify-between">
            <button
              onClick={() => setActivePacketIndex((i) => (i > 0 ? i - 1 : 2))}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-medium"
            >
              Previous
            </button>
            <button
              onClick={() => setActivePacketIndex((i) => (i < 2 ? i + 1 : 0))}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 text-xs font-bold flex items-center gap-1 shadow-sm"
            >
              <span>{activePacketIndex === 2 ? 'Replay Handshake' : 'Next Packet'}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
