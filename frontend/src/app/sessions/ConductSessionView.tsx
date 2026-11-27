import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Radio,
  Code2,
  FileText,
  PenTool,
  Send,
  FolderKanban,
  Eraser,
  Copy,
  Check,
  Star,
  X,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TeachingResource } from '@shared/types';

export const ConductSessionView: React.FC = () => {
  const {
    currentRole,
    user,
    sessions,
    selectedSessionId,
    setCurrentView,
    sessionChats,
    addSessionChatMessage,
    updateSessionWorkspace,
    completeSession,
    helpRequests,
    teachingResources,
    showToast,
  } = useApp();

  const isHelper = currentRole === 'helper';
  const session =
    sessions.find((s) => s.id === selectedSessionId) ||
    sessions.find(
      (s) =>
        (isHelper ? s.helperId === user.id : s.studentId === user.id) &&
        ['in_progress', 'accepted'].includes(s.status)
    );

  const [activeTab, setActiveTab] = useState<'whiteboard' | 'code' | 'notes'>('whiteboard');
  const [chatText, setChatText] = useState('');
  const [notesDraft, setNotesDraft] = useState(session?.notes || '');
  const [codeDraft, setCodeDraft] = useState(
    session?.sharedCode ||
      `// DoubtConnect Collaborative Code Pad\n// Topic: ${session?.topic || 'Coursework Review'}\n`
  );
  const [codeLang, setCodeLang] = useState(session?.sharedCodeLanguage || 'cpp');
  const [copiedCode, setCopiedCode] = useState(false);

  // Elapsed timer
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Whiteboard canvas state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [penColor, setPenColor] = useState(isHelper ? '#159C82' : '#6554D9');

  // Teaching Hub Picker (Mentor-only) & End Session Modal
  const [hubPickerOpen, setHubPickerOpen] = useState(false);
  const [endModalOpen, setEndModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');

  useEffect(() => {
    if (session) {
      setNotesDraft(session.notes || '');
      if (session.sharedCode) setCodeDraft(session.sharedCode);
      if (session.sharedCodeLanguage) setCodeLang(session.sharedCodeLanguage);
    }
  }, [session?.id]);

  useEffect(() => {
    if (!session || session.status === 'completed') return;
    const timer = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [session?.id, session?.status]);

  if (!session) {
    return (
      <div className="bg-white dark:bg-[#1E2128] rounded-3xl border border-[#E2E0D8] dark:border-[#262A33] p-10 text-center space-y-4 animate-fade-in">
        <div
          className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center ${
            isHelper ? 'bg-[#159C82]/10 text-[#159C82]' : 'bg-[#6554D9]/10 text-[#6554D9]'
          }`}
        >
          <Radio className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-extrabold text-[#1E2128] dark:text-[#F7F6F2]">
          No Active {isHelper ? 'Conduct Session' : 'Live Learning Session'} Selected
        </h2>
        <p className="text-sm text-[#575B66] dark:text-[#9EA1AA] max-w-md mx-auto">
          {isHelper
            ? 'Accept an incoming student request or pick a scheduled session from My Sessions to launch your mentoring room.'
            : 'Wait for a peer mentor to accept your request, or join an upcoming session from My Sessions.'}
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setCurrentView(isHelper ? 'incoming-requests' : 'sessions')}
            className={`px-5 py-2.5 rounded-xl text-white text-xs font-semibold ${
              isHelper ? 'bg-[#159C82] hover:bg-[#10806A]' : 'bg-[#6554D9] hover:bg-[#5543CA]'
            }`}
          >
            {isHelper ? 'Open Incoming Requests' : 'View My Sessions'}
          </button>
        </div>
      </div>
    );
  }

  const linkedRequest = helpRequests.find(
    (r) => r.id === session.requestId || r.sessionId === session.id
  );
  const messages = sessionChats[session.id] || [];
  const counterpartName = isHelper ? session.studentName : session.helperName;
  const counterpartAvatar = isHelper ? session.studentAvatar : session.helperAvatar;
  const counterpartRoleLabel = isHelper ? 'Student' : 'Peer Mentor';

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const rem = (sec % 60).toString().padStart(2, '0');
    return `${mins}:${rem}`;
  };

  // Whiteboard drawing handlers
  const getCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleDrawStart = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const handleDrawMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleDrawEnd = () => {
    setIsDrawing(false);
  };

  const clearWhiteboard = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const stampSampleBst = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.save();
    ctx.strokeStyle = isHelper ? '#159C82' : '#6554D9';
    ctx.fillStyle = isHelper ? '#159C82' : '#6554D9';
    ctx.lineWidth = 2;
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const drawEdge = (x1: number, y1: number, x2: number, y2: number) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    const drawNode = (x: number, y: number, label: string) => {
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#20232B';
      ctx.fillText(label, x, y);
    };

    drawEdge(320, 55, 210, 130);
    drawEdge(320, 55, 430, 130);
    drawEdge(430, 130, 365, 205);
    drawEdge(430, 130, 495, 205);
    drawNode(320, 55, '50');
    drawNode(210, 130, '30');
    drawNode(430, 130, '70');
    drawNode(365, 205, '60');
    drawNode(495, 205, '80');
    ctx.restore();
  };

  const handleSaveNotesAndCode = () => {
    updateSessionWorkspace(session.id, {
      notes: notesDraft,
      sharedCode: codeDraft,
      sharedCodeLanguage: codeLang,
    });
    showToast('Workspace code & notes synced.', 'success');
  };

  const handleInsertTeachingResource = (res: TeachingResource) => {
    if (res.codeSnippet) {
      setCodeDraft(res.codeSnippet);
      if (res.codeLanguage) setCodeLang(res.codeLanguage);
      updateSessionWorkspace(session.id, {
        sharedCode: res.codeSnippet,
        sharedCodeLanguage: res.codeLanguage || codeLang,
      });
      setActiveTab('code');
    } else {
      const updatedNotes = `${notesDraft ? `${notesDraft}\n\n` : ''}### ${res.title}\n${res.content}`;
      setNotesDraft(updatedNotes);
      updateSessionWorkspace(session.id, { notes: updatedNotes });
      setActiveTab('notes');
    }
    addSessionChatMessage(session.id, {
      senderId: user.id,
      senderName: user.name,
      role: currentRole,
      text: `Shared Teaching Hub resource: "${res.title}" (${res.topic}).`,
    });
    setHubPickerOpen(false);
    showToast(`Inserted "${res.title}" into workspace.`, 'success');
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    addSessionChatMessage(session.id, {
      senderId: user.id,
      senderName: user.name,
      role: currentRole,
      text: chatText.trim(),
    });
    setChatText('');
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeDraft);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {}
  };

  const handleConfirmEndSession = (e: React.FormEvent) => {
    e.preventDefault();
    completeSession(session.id, {
      notes: notesDraft,
      sharedCode: codeDraft,
      feedbackRating: isHelper ? undefined : rating,
      feedbackComment: feedbackText.trim() || undefined,
    });
    setEndModalOpen(false);
    setCurrentView('sessions');
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top Session Bar (Role-Distinct Styling & Single End Session Action) */}
      <div className="bg-white dark:bg-[#1E2128] rounded-2xl p-4 sm:p-5 border border-[#E2E0D8] dark:border-[#262A33] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setCurrentView('sessions')}
            className="p-2 rounded-xl border border-[#E2E0D8] dark:border-[#2E323D] text-[#575B66] dark:text-[#D1D5DB] hover:bg-[#EFEEE9] dark:hover:bg-[#262A33] shrink-0"
            aria-label="Back to My Sessions"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <img
            src={counterpartAvatar}
            alt={counterpartName}
            className="w-10 h-10 rounded-full object-cover shrink-0"
          />

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  isHelper
                    ? 'bg-[#159C82]/15 text-[#10806A] dark:text-[#34D399]'
                    : 'bg-[#6554D9]/15 text-[#6554D9] dark:text-[#A5B4FC]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                    isHelper ? 'bg-[#159C82]' : 'bg-[#6554D9]'
                  }`}
                />
                {isHelper ? 'Conduct Session (Mentor)' : 'Live Learning Session'}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[#737783]">
                <Clock className="w-3.5 h-3.5" />
                {formatDuration(elapsedSeconds)}
              </span>
            </div>
            <h1 className="text-base sm:text-lg font-extrabold text-[#1E2128] dark:text-[#F7F6F2] truncate mt-0.5">
              {session.topic} &bull; with {counterpartName} ({counterpartRoleLabel})
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isHelper && (
            <button
              type="button"
              onClick={() => setHubPickerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#159C82]/40 text-[#10806A] dark:text-[#34D399] hover:bg-[#159C82]/10 text-xs font-semibold"
            >
              <FolderKanban className="w-4 h-4" />
              Share from Teaching Hub
            </button>
          )}

          {session.status !== 'completed' && (
            <button
              type="button"
              onClick={() => setEndModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D85D62] hover:bg-[#C2464B] text-white text-xs font-semibold shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              End Session
            </button>
          )}
        </div>
      </div>

      {/* Role-Specific Context Strip */}
      {isHelper && linkedRequest ? (
        <div className="bg-[#159C82]/[0.06] dark:bg-[#159C82]/10 border border-[#159C82]/25 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div>
            <p className="font-bold text-[#10806A] dark:text-[#34D399] mb-0.5">
              Student&apos;s Prior Attempt
            </p>
            <p className="text-[#2E323D] dark:text-[#D1D5DB]">
              {linkedRequest.whatTried || linkedRequest.description}
            </p>
          </div>
          <div>
            <p className="font-bold text-amber-700 dark:text-amber-300 mb-0.5 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              Teaching Focus / Bottleneck
            </p>
            <p className="text-[#2E323D] dark:text-[#D1D5DB]">
              {linkedRequest.whereStuck || 'Walk through core intuition and trace a concrete example step-by-step.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-[#6554D9]/[0.06] dark:bg-[#6554D9]/10 border border-[#6554D9]/25 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#2E323D] dark:text-[#D1D5DB]">
            <strong className="text-[#6554D9] dark:text-[#A5B4FC]">Learning Goal:</strong> Clarify{' '}
            <strong>{session.topic}</strong> ({session.subject}) collaboratively using the shared board, code editor, and notes.
          </span>
          <span className="text-[#737783]">
            Session Format: {session.format === 'in_person' ? 'On-Campus + Shared Notes' : 'Live Interactive Workspace'}
          </span>
        </div>
      )}

      {/* Main Collaborative Workspace: Left Tabs (Whiteboard / Code / Notes) + Right Chat */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Collaborative Canvas Area */}
        <div className="lg:col-span-2 bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-sm overflow-hidden flex flex-col">
          {/* Workspace Tabs */}
          <div className="px-4 py-3 border-b border-[#E2E0D8] dark:border-[#262A33] flex flex-wrap items-center justify-between gap-2 bg-[#F7F6F2] dark:bg-[#16181D]/50">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'whiteboard', label: 'Whiteboard', icon: PenTool },
                  { id: 'code', label: 'Code Pad', icon: Code2 },
                  { id: 'notes', label: 'Study Notes', icon: FileText },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      active
                        ? isHelper
                          ? 'bg-[#159C82] text-white'
                          : 'bg-[#6554D9] text-white'
                        : 'text-[#575B66] dark:text-[#D1D5DB] hover:bg-[#E2E0D8]/60 dark:hover:bg-[#262A33]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab !== 'whiteboard' && (
              <button
                type="button"
                onClick={handleSaveNotesAndCode}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E2E0D8]/70 dark:bg-[#262A33] text-[#262A33] dark:text-[#EFEEE9] hover:bg-[#CECBC0]/70 dark:hover:bg-[#2E323D]"
              >
                Save Changes
              </button>
            )}
          </div>

          {/* Tab Panels */}
          {activeTab === 'whiteboard' && (
            <div className="p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {['#6554D9', '#159C82', '#D97706', '#20232B'].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setPenColor(color)}
                      aria-label={`Select pen color ${color}`}
                      className={`w-6 h-6 rounded-full border-2 ${
                        penColor === color ? 'border-[#1E2128] dark:border-white scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={stampSampleBst}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#EFEEE9] dark:bg-[#262A33] text-[#2E323D] dark:text-[#EFEEE9] hover:bg-[#E2E0D8] dark:hover:bg-[#2E323D]"
                  >
                    + Insert Tree Sketch
                  </button>
                  <button
                    type="button"
                    onClick={clearWhiteboard}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#C2464B] hover:bg-[#FBEFEF] dark:hover:bg-[#3D1315]/40"
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    Clear
                  </button>
                </div>
              </div>

              <canvas
                ref={canvasRef}
                width={640}
                height={320}
                onMouseDown={handleDrawStart}
                onMouseMove={handleDrawMove}
                onMouseUp={handleDrawEnd}
                onMouseLeave={handleDrawEnd}
                className="w-full h-72 sm:h-80 rounded-xl border border-[#E2E0D8] dark:border-[#2E323D] bg-white cursor-crosshair touch-none"
              />
            </div>
          )}

          {activeTab === 'code' && (
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <select
                  value={codeLang}
                  onChange={(e) => setCodeLang(e.target.value)}
                  className="px-2.5 py-1 text-xs rounded-lg bg-[#EFEEE9] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                >
                  <option value="cpp">C++</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="sql">SQL</option>
                  <option value="javascript">JavaScript</option>
                </select>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#6554D9] dark:text-[#A5B4FC]"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedCode ? 'Copied' : 'Copy Code'}
                </button>
              </div>
              <textarea
                rows={13}
                value={codeDraft}
                onChange={(e) => setCodeDraft(e.target.value)}
                className="w-full p-4 rounded-xl bg-[#16181D] text-[#EFEEE9] font-mono text-xs border border-[#262A33] leading-relaxed"
              />
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="p-4 space-y-2">
              <p className="text-xs text-[#737783]">
                Shared takeaways visible to both {session.studentName} and {session.helperName}.
              </p>
              <textarea
                rows={13}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Write step-by-step takeaways, formulas, or edge cases discussed..."
                className="w-full p-4 rounded-xl bg-[#F7F6F2] dark:bg-[#16181D]/70 text-sm border border-[#E2E0D8] dark:border-[#262A33] leading-relaxed"
              />
            </div>
          )}
        </div>

        {/* Right Column: Live Session Chat */}
        <div className="bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-sm flex flex-col h-[460px]">
          <div className="px-4 py-3 border-b border-[#E2E0D8] dark:border-[#262A33] bg-[#F7F6F2] dark:bg-[#16181D]/50">
            <h2 className="text-sm font-bold text-[#1E2128] dark:text-[#F7F6F2]">
              Session Chat
            </h2>
            <p className="text-[11px] text-[#737783]">
              Real-time messages with {counterpartName}
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 ? (
              <p className="text-xs text-[#9EA1AA] text-center py-8">
                Say hello and align on what to walk through first.
              </p>
            ) : (
              messages.map((m) => {
                const isMine = m.senderId === user.id || m.role === currentRole;
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                  >
                    <span className="text-[10px] text-[#9EA1AA] mb-1">
                      {m.senderName} &bull; {m.time}
                    </span>
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                        isMine
                          ? isHelper
                            ? 'bg-[#159C82] text-white rounded-br-sm'
                            : 'bg-[#6554D9] text-white rounded-br-sm'
                          : 'bg-[#EFEEE9] dark:bg-[#262A33] text-[#262A33] dark:text-[#EFEEE9] rounded-bl-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form
            onSubmit={handleSendChat}
            className="p-3 border-t border-[#E2E0D8] dark:border-[#262A33] flex items-center gap-2"
          >
            <input
              type="text"
              value={chatText}
              onChange={(e) => setChatText(e.target.value)}
              placeholder={`Message ${counterpartName.split(' ')[0]}...`}
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className={`p-2 rounded-xl text-white ${
                isHelper ? 'bg-[#159C82] hover:bg-[#10806A]' : 'bg-[#6554D9] hover:bg-[#5543CA]'
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Mentor Teaching Hub Quick Picker */}
      {hubPickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
            <div className="px-5 py-4 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                Insert from Teaching Hub
              </h3>
              <button
                type="button"
                onClick={() => setHubPickerOpen(false)}
                className="p-1.5 rounded-lg text-[#9EA1AA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-3">
              {teachingResources.map((res) => (
                <div
                  key={res.id}
                  className="p-3.5 rounded-xl bg-[#F7F6F2] dark:bg-[#16181D]/60 border border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1E2128] dark:text-[#F7F6F2] truncate">
                      {res.title}
                    </p>
                    <p className="text-[11px] text-[#737783]">
                      {res.subject} &bull; {res.topic}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleInsertTeachingResource(res)}
                    className="px-3 py-1.5 rounded-lg bg-[#159C82] hover:bg-[#10806A] text-white text-xs font-semibold shrink-0"
                  >
                    Insert
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* End Session & Wrap-Up Modal */}
      {endModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16181D]/60 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleConfirmEndSession}
            className="w-full max-w-md bg-white dark:bg-[#1E2128] rounded-2xl border border-[#E2E0D8] dark:border-[#262A33] shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#E2E0D8] dark:border-[#262A33] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1E2128] dark:text-[#F7F6F2]">
                {isHelper ? 'Complete Mentoring Session' : 'End & Rate Learning Session'}
              </h3>
              <button
                type="button"
                onClick={() => setEndModalOpen(false)}
                className="p-1.5 rounded-lg text-[#9EA1AA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {!isHelper && (
                <div>
                  <label className="block text-xs font-semibold mb-2">
                    How helpful was {session.helperName}?
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setRating(num)}
                        className="p-1.5 rounded-lg hover:bg-[#EFEEE9] dark:hover:bg-[#262A33]"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            num <= rating ? 'text-amber-500 fill-amber-500' : 'text-[#D1D5DB]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  {isHelper ? 'Session Summary Note (optional)' : 'Feedback for Mentor (optional)'}
                </label>
                <textarea
                  rows={3}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder={
                    isHelper
                      ? 'Summarize key concepts covered and next practice steps...'
                      : 'Share what helped you most in this session...'
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl bg-[#F7F6F2] dark:bg-[#262A33] border border-[#E2E0D8] dark:border-[#2E323D]"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E2E0D8] dark:border-[#262A33] flex justify-end gap-2 bg-[#F7F6F2] dark:bg-[#16181D]/60">
              <button
                type="button"
                onClick={() => setEndModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#575B66] dark:text-[#D1D5DB]"
              >
                Resume Session
              </button>
              <button
                type="submit"
                className={`px-5 py-2 rounded-xl text-white text-xs font-semibold ${
                  isHelper ? 'bg-[#159C82] hover:bg-[#10806A]' : 'bg-[#6554D9] hover:bg-[#5543CA]'
                }`}
              >
                Finish & Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
