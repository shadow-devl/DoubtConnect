import React, { useState } from 'react';
import { UniversalDiagramData, detectOrParseDiagram } from './diagramParser';
import { TreeDiagram } from './TreeDiagram';
import { NetworkDiagram } from './NetworkDiagram';
import { FlowchartDiagram } from './FlowchartDiagram';
import { DatabaseDiagram } from './DatabaseDiagram';
import { DataStructureDiagram } from './DataStructureDiagram';
import {
  Sparkles,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  Terminal,
  Layers,
  HelpCircle,
  FileCode,
  Share2
} from 'lucide-react';

interface UniversalDiagramViewerProps {
  rawDiagramText?: string;
  topic?: string;
  subject?: string;
  customData?: UniversalDiagramData | null;
  className?: string;
}

export const UniversalDiagramViewer: React.FC<UniversalDiagramViewerProps> = ({
  rawDiagramText,
  topic,
  subject,
  customData,
  className = '',
}) => {
  // Parse or detect the best diagram data
  const diagramData: UniversalDiagramData | null =
    customData !== undefined ? customData : detectOrParseDiagram(rawDiagramText, topic, subject);

  // If no diagram data detected or requested, render nothing
  if (!diagramData) {
    return null;
  }

  const [activeTab, setActiveTab] = useState<'visual' | 'notes' | 'raw'>('visual');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy =
      rawDiagramText ||
      diagramData.rawAscii ||
      JSON.stringify(diagramData, null, 2);
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderActiveDiagram = () => {
    switch (diagramData.type) {
      case 'tree':
        return <TreeDiagram data={diagramData} />;
      case 'network':
        return <NetworkDiagram data={diagramData} />;
      case 'flowchart':
        return <FlowchartDiagram data={diagramData} />;
      case 'database':
        return <DatabaseDiagram data={diagramData} />;
      case 'array':
      case 'stack_queue':
      case 'linkedlist':
        return <DataStructureDiagram data={diagramData} />;
      default:
        return <TreeDiagram data={diagramData} />;
    }
  };

  const containerContent = (
    <div
      className={`rounded-2xl border border-slate-700/80 bg-[#090D18] text-slate-100 shadow-xl overflow-hidden transition-all ${className} ${
        isFullscreen
          ? 'fixed inset-4 z-50 flex flex-col justify-between max-w-6xl mx-auto my-auto max-h-[92vh] overflow-y-auto ring-2 ring-brand-500/50'
          : ''
      }`}
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 bg-slate-900/90">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-brand-500 to-indigo-600 text-white shadow-sm shadow-brand-500/30">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-white tracking-tight">
                {diagramData.title}
              </h3>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-slate-800 text-[10px] font-semibold text-slate-300 border border-slate-700">
                {diagramData.category}
              </span>
            </div>
            {diagramData.subtitle && (
              <p className="text-[11px] text-slate-400 mt-0.5">{diagramData.subtitle}</p>
            )}
          </div>
        </div>

        {/* View Mode Tabs + Action Buttons */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center rounded-xl bg-slate-800/90 p-0.5 border border-slate-700/80 text-xs">
            <button
              onClick={() => setActiveTab('visual')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition-all ${
                activeTab === 'visual'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive Diagram</span>
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition-all ${
                activeTab === 'notes'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Key Concepts</span>
            </button>
            <button
              onClick={() => setActiveTab('raw')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition-all ${
                activeTab === 'raw'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Raw ASCII</span>
            </button>
          </div>

          {/* Copy and Fullscreen Controls */}
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Copy Diagram Structure"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title={isFullscreen ? 'Exit Fullscreen' : 'View Expanded'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="p-4">
        {activeTab === 'visual' && renderActiveDiagram()}

        {activeTab === 'notes' && (
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              Key Diagram Intuition &amp; Invariants:
            </h4>
            <div className="space-y-2">
              {(diagramData.notes || [
                'Always verify that data invariants hold after any structural modification.',
                'Subtree properties are preserved by identifying the appropriate successor or predecessor.',
                'Time complexity is proportional to tree height O(h).'
              ]).map((note, nIdx) => (
                <div key={nIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400 mt-1.5 flex-shrink-0" />
                  <span className="leading-relaxed">{note}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'raw' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 pb-1">
              <span>Original Text Representation:</span>
              <button onClick={handleCopy} className="text-brand-400 hover:underline flex items-center gap-1">
                <Copy className="w-3 h-3" /> Copy ASCII
              </button>
            </div>
            <pre className="rounded-xl bg-black p-4 font-mono text-xs text-emerald-400 overflow-x-auto border border-slate-800">
              <code>
                {rawDiagramText ||
                  diagramData.rawAscii ||
                  `     [50]               Delete 50:
    /    \\              1. Inorder successor = 60
  [30]   [70]           2. Replace 50 with 60
        /    \\          3. Delete original 60 from right subtree
      [60]   [80]`}
              </code>
            </pre>
          </div>
        )}
      </div>

      {/* Footer Status */}
      <div className="px-4 py-2 border-t border-slate-800/80 bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>High-Definition Vector Rendering &bull; Applicable across all coursework diagrams</span>
        </span>
        <span className="font-mono text-slate-500">DoubtConnect Visual Engine v3.0</span>
      </div>
    </div>
  );

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
        {containerContent}
      </div>
    );
  }

  return containerContent;
};
