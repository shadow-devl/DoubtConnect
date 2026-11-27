import React, { useState, useMemo } from 'react';
import { TreeNode, UniversalDiagramData } from './diagramParser';
import { ArrowRight, RefreshCw, ZoomIn, ZoomOut, Info, GitBranch } from 'lucide-react';

interface TreeDiagramProps {
  data: UniversalDiagramData;
}

interface PositionedNode {
  id: string;
  value: string;
  label?: string;
  status?: TreeNode['status'];
  x: number;
  y: number;
  depth: number;
  parentX?: number;
  parentY?: number;
  isRightChild?: boolean;
  leftVal?: string;
  rightVal?: string;
}

function getTreeHeight(node?: TreeNode): number {
  if (!node) return 0;
  return 1 + Math.max(getTreeHeight(node.left), getTreeHeight(node.right));
}

function getInorder(node?: TreeNode, acc: string[] = []): string[] {
  if (!node) return acc;
  getInorder(node.left, acc);
  acc.push(String(node.value));
  getInorder(node.right, acc);
  return acc;
}

function layoutTree(
  node: TreeNode | undefined,
  x: number,
  y: number,
  spread: number,
  depth: number,
  yStep: number,
  out: PositionedNode[],
  parent?: { x: number; y: number; isRightChild: boolean }
) {
  if (!node) return;
  out.push({
    id: node.id,
    value: String(node.value),
    label: node.label,
    status: node.status,
    x,
    y,
    depth,
    parentX: parent?.x,
    parentY: parent?.y,
    isRightChild: parent?.isRightChild,
    leftVal: node.left ? String(node.left.value) : undefined,
    rightVal: node.right ? String(node.right.value) : undefined,
  });
  const nextSpread = Math.max(spread * 0.52, 42);
  if (node.left) {
    layoutTree(node.left, x - spread, y + yStep, nextSpread, depth + 1, yStep, out, {
      x,
      y,
      isRightChild: false,
    });
  }
  if (node.right) {
    layoutTree(node.right, x + spread, y + yStep, nextSpread, depth + 1, yStep, out, {
      x,
      y,
      isRightChild: true,
    });
  }
}

export const TreeDiagram: React.FC<TreeDiagramProps> = ({ data }) => {
  const rootNode = data.treeData?.root;
  const isBstDeletionDemo = rootNode?.id === 'node_50' && data.title.includes('BST Deletion');

  const [activeStep, setActiveStep] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(rootNode?.id || null);

  const steps = data.steps || [];

  const treeHeight = useMemo(() => getTreeHeight(rootNode), [rootNode]);
  const inorderList = useMemo(() => getInorder(rootNode), [rootNode]);
  const viewHeight = Math.max(240, treeHeight * 82 + 40);
  const yStep = Math.min(82, (viewHeight - 75) / Math.max(treeHeight - 1, 1));

  const positionedNodes = useMemo(() => {
    if (!rootNode) return [];
    const list: PositionedNode[] = [];
    const initialSpread = treeHeight <= 2 ? 120 : treeHeight === 3 ? 125 : 135;
    layoutTree(rootNode, 270, 48, initialSpread, 0, yStep, list);
    return list;
  }, [rootNode, treeHeight, yStep]);

  const selectedNodeInfo =
    positionedNodes.find((n) => n.id === selectedNodeId) || positionedNodes[0];

  const getDisplayValue = (n: PositionedNode) => {
    if (isBstDeletionDemo && activeStep >= 3 && n.id === 'node_50') return '60';
    return n.value;
  };

  const getDisplayLabel = (n: PositionedNode) => {
    if (isBstDeletionDemo) {
      if (n.id === 'node_50') return activeStep >= 3 ? 'Replaced (60)' : 'Target (50)';
      if (n.id === 'node_60') return activeStep === 4 ? 'Deleted' : 'Successor';
    }
    return n.label;
  };

  const getNodeFill = (n: PositionedNode) => {
    if (isBstDeletionDemo) {
      if (activeStep === 1 && n.id === 'node_50') return 'url(#grad-target)';
      if (activeStep === 2 && n.id === 'node_60') return 'url(#grad-successor)';
      if (activeStep === 3 && n.id === 'node_50') return 'url(#grad-replaced)';
      if (activeStep === 4 && n.id === 'node_60') return 'url(#grad-deleted)';
    }
    if (selectedNodeId === n.id && !isBstDeletionDemo) return 'url(#grad-replaced)';
    switch (n.status) {
      case 'root':
        return 'url(#grad-root)';
      case 'target':
        return 'url(#grad-target)';
      case 'successor':
        return 'url(#grad-successor)';
      case 'highlight':
        return 'url(#grad-replaced)';
      default:
        return 'url(#grad-normal)';
    }
  };

  const getNodeStroke = (n: PositionedNode) => {
    if (isBstDeletionDemo) {
      if (activeStep === 1 && n.id === 'node_50') return '#FB7185';
      if (activeStep === 2 && n.id === 'node_60') return '#FBBF24';
      if (activeStep === 3 && n.id === 'node_50') return '#34D399';
      if (activeStep === 4 && n.id === 'node_60') return '#64748B';
    }
    if (selectedNodeId === n.id && !isBstDeletionDemo) return '#34D399';
    switch (n.status) {
      case 'root':
        return '#818CF8';
      case 'target':
        return '#FB7185';
      case 'successor':
        return '#FBBF24';
      default:
        return '#38BDF8';
    }
  };

  const currentStep = steps.find((s) => s.stepNumber === activeStep) || steps[0];

  return (
    <div className="space-y-4">
      {/* Toolbar: Step Walkthrough (if steps exist) + Zoom */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
        {steps.length > 0 ? (
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="font-semibold text-slate-400 mr-1 flex items-center gap-1">
              <RefreshCw className="w-3.5 h-3.5 text-brand-400" /> Walkthrough:
            </span>
            {steps.map((st) => (
              <button
                key={st.stepNumber}
                type="button"
                onClick={() => {
                  setActiveStep(st.stepNumber);
                  setSelectedNodeId(st.activeNodeId || null);
                }}
                className={`px-3 py-1 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                  activeStep === st.stepNumber
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <span>Step {st.stepNumber}</span>
                {activeStep === st.stepNumber && <ArrowRight className="w-3 h-3 text-white" />}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2 text-slate-300 font-semibold">
            <GitBranch className="w-3.5 h-3.5 text-sky-400" />
            <span>
              {positionedNodes.length} Nodes &bull; Height {treeHeight}
            </span>
          </div>
        )}

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.1))}
            className="p-1 rounded-md bg-slate-800 text-slate-300 hover:bg-slate-700"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono text-slate-400 px-1">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
            className="p-1 rounded-md bg-slate-800 text-slate-300 hover:bg-slate-700"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoomLevel(1);
              setActiveStep(1);
              setSelectedNodeId(rootNode?.id || null);
            }}
            className="text-[11px] text-brand-400 hover:underline ml-1"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Dynamic Colorful SVG Tree */}
        <div className="lg:col-span-8 rounded-2xl bg-[#090D16] border border-slate-800/90 p-4 relative overflow-hidden flex flex-col items-center justify-center min-h-[260px] shadow-inner">
          <div className="w-full flex items-center justify-center transition-transform duration-200" style={{ transform: `scale(${zoomLevel})` }}>
            <svg
              viewBox={`0 0 540 ${viewHeight}`}
              className="w-full max-w-[540px] h-auto overflow-visible select-none"
            >
              <defs>
                <linearGradient id="grad-root" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818CF8" />
                  <stop offset="100%" stopColor="#4F46E5" />
                </linearGradient>
                <linearGradient id="grad-normal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#0284C7" />
                </linearGradient>
                <linearGradient id="grad-target" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FB7185" />
                  <stop offset="100%" stopColor="#E11D48" />
                </linearGradient>
                <linearGradient id="grad-successor" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FBBF24" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>
                <linearGradient id="grad-replaced" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34D399" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <linearGradient id="grad-deleted" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#64748B" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
              </defs>

              {/* Edges drawn ONLY for existing children */}
              {positionedNodes.map((n) =>
                n.parentX !== undefined && n.parentY !== undefined ? (
                  <line
                    key={`edge_${n.id}`}
                    x1={n.parentX}
                    y1={n.parentY}
                    x2={n.x}
                    y2={n.y}
                    stroke={
                      isBstDeletionDemo && activeStep >= 2 && (n.id === 'node_70' || n.id === 'node_60')
                        ? '#F59E0B'
                        : '#475569'
                    }
                    strokeWidth={
                      isBstDeletionDemo && activeStep >= 2 && (n.id === 'node_70' || n.id === 'node_60')
                        ? '3'
                        : '2.5'
                    }
                    strokeDasharray={
                      isBstDeletionDemo && activeStep === 4 && n.id === 'node_60' ? '4 3' : 'none'
                    }
                    strokeLinecap="round"
                  />
                ) : null
              )}

              {/* Dynamic Nodes */}
              {positionedNodes.map((n) => {
                const radius = n.depth === 0 ? 23 : n.depth === 1 ? 21 : 19;
                const displayVal = getDisplayValue(n);
                const labelText = getDisplayLabel(n);
                const isDeleted = isBstDeletionDemo && activeStep === 4 && n.id === 'node_60';

                return (
                  <g
                    key={n.id}
                    className="cursor-pointer transition-transform hover:scale-105"
                    onClick={() => setSelectedNodeId(n.id)}
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={radius}
                      fill={getNodeFill(n)}
                      stroke={getNodeStroke(n)}
                      strokeWidth="2.5"
                      strokeDasharray={isDeleted ? '3 3' : 'none'}
                    />
                    <text
                      x={n.x}
                      y={n.y + 5}
                      textAnchor="middle"
                      fill={isDeleted ? '#94A3B8' : '#FFFFFF'}
                      fontSize={displayVal.length > 3 ? '11' : '14'}
                      fontWeight="bold"
                      fontFamily="sans-serif"
                    >
                      {displayVal}
                    </text>
                    {labelText && (
                      <text
                        x={n.x}
                        y={n.depth === 0 ? n.y - 30 : n.y + radius + 14}
                        textAnchor="middle"
                        fill={n.depth === 0 ? '#A5B4FC' : '#94A3B8'}
                        fontSize="10"
                        fontWeight="bold"
                      >
                        {labelText}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Dynamic Legend */}
          <div className="w-full pt-3 mt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-around gap-2 text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span>Root Node</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span>Child / Leaf Node</span>
            </div>
            {isBstDeletionDemo ? (
              <>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span>Target (50)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span>Successor (60)</span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span>Selected Node</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Context Card */}
        <div className="lg:col-span-4 rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col justify-between">
          {isBstDeletionDemo && currentStep ? (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-brand-400" />
                    Deletion Logic
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-brand-900/60 text-brand-300 text-[10px] font-bold">
                    Step {activeStep} of {steps.length}
                  </span>
                </div>

                <div className="rounded-xl bg-slate-800/80 p-3 border border-slate-700/60">
                  <h4 className="text-xs font-bold text-emerald-400 mb-1">{currentStep.title}</h4>
                  <p className="text-xs text-slate-200 leading-relaxed">{currentStep.explanation}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveStep((s) => (s > 1 ? s - 1 : steps.length))}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-medium"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep((s) => (s < steps.length ? s + 1 : 1))}
                  className="px-3.5 py-1.5 rounded-lg bg-brand-600 text-white hover:bg-brand-500 text-xs font-bold flex items-center gap-1"
                >
                  <span>{activeStep === steps.length ? 'Restart' : 'Next Step'}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-sky-400" />
                  Node Inspector
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-800 text-sky-300 text-[10px] font-bold">
                  Depth {selectedNodeInfo?.depth ?? 0}
                </span>
              </div>

              {selectedNodeInfo && (
                <div className="rounded-xl bg-slate-800/80 p-3 border border-slate-700/60 space-y-1.5 text-xs">
                  <p className="font-bold text-emerald-400">Node: {selectedNodeInfo.value}</p>
                  <p className="text-slate-300">
                    Left child: <span className="text-white font-semibold">{selectedNodeInfo.leftVal || 'NULL'}</span>
                  </p>
                  <p className="text-slate-300">
                    Right child: <span className="text-white font-semibold">{selectedNodeInfo.rightVal || 'NULL'}</span>
                  </p>
                </div>
              )}

              <div className="rounded-xl bg-slate-800/60 p-3 border border-slate-800 text-xs space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Inorder Traversal
                </span>
                <p className="font-mono text-sky-300 leading-relaxed">
                  {inorderList.join(' → ')}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
