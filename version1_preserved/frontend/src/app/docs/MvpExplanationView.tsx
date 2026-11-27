import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Target,
  Users,
  CheckCircle,
  AlertTriangle,
  Flame,
  HelpCircle,
  ArrowRight,
  Sparkles,
  Layers,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';

export const MvpExplanationView: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Title */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          <Sparkles className="w-4 h-4" />
          <span>INT335 Design Thinking Project — P23 Stage 4 Prototype</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-1">
          DoubtConnect MVP Explanation & Evaluation Document
        </h1>
        <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
          Research Direction: "How might we help students find suitable peer explainers when they get stuck on coursework outside classroom hours?"
        </p>
      </div>

      {/* Honest Demonstration Notice Box */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-4 dark:border-amber-900/60 dark:bg-amber-950/30 flex items-start gap-3 animate-fadeInUp">
        <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
          <strong className="block font-bold">Important Demonstration Data Notice:</strong>
          All student names, ratings (e.g. 4.8), review numbers (e.g. 32 reviews), doubt questions, and session bookings in this website prototype are simulated demonstration records created solely for INT335 Stage 4 prototype demonstration. No actual student interview data, real personal contact information, or pre-mature validation claims are represented.
        </div>
      </div>

      {/* 1. Problem Being Addressed */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <Target className="w-5 h-5 text-rose-500" />
          <h2>1. The Problem Being Addressed</h2>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed space-y-2">
          <p>
            University students frequently encounter conceptual roadblocks outside classroom hours (at 9:00 PM in hostels or study halls) when professors and teaching assistants are unavailable.
          </p>
          <p>
            Existing informal channels (such as chaotic WhatsApp groups or Discord servers) fail because:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-400">
            <li>Questions get buried under memes and general chatter without structured context.</li>
            <li>Capable peer explainers are overwhelmed by duplicate, vague questions with no time boundaries.</li>
            <li>Students feel embarrassed or hesitant to ask basic conceptual questions publicly.</li>
            <li>There is no visibility into which peer is currently available or willing to explain.</li>
          </ul>
        </div>
      </section>

      {/* 2. Main Users */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <Users className="w-5 h-5 text-indigo-500" />
          <h2>2. The Main Users</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
              User Persona 1
            </span>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-2">
              The Stuck Student (e.g., Aarav Patel)
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-400 mt-1 leading-relaxed">
              Encountering a specific bottleneck on Question 3 of coursework (e.g. BST deletion case 3). Needs quick, understandable peer intuition rather than an intimidating formal consultation.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
              User Persona 2
            </span>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-2">
              The Capable Peer Explainer (e.g., Rohan Mehta)
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-400 mt-1 leading-relaxed">
              Senior or strong classmate who enjoys teaching to solidify their own concepts, but needs boundary control over their time slots and availability status so they aren't bombarded.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Core MVP Features */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <CheckCircle className="w-5 h-5 text-emerald-500" />
          <h2>3. Core Features in This Prototype</h2>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 text-xs sm:text-sm space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold flex-shrink-0">
                1
              </span>
              <div>
                <strong className="text-slate-900 dark:text-white">Structured Question Submission:</strong>
                <p className="text-slate-600 dark:text-slate-400 text-xs mt-0.5">Captures Subject, Topic, What was tried, Where stuck, and Urgency.</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold flex-shrink-0">
                2
              </span>
              <div>
                <strong className="text-slate-900 dark:text-white">Transparent Peer Matching:</strong>
                <p className="text-slate-600 dark:text-slate-400 text-xs mt-0.5">Recommends helpers with clear "Why recommended?" rationale.</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold flex-shrink-0">
                3
              </span>
              <div>
                <strong className="text-slate-900 dark:text-white">Availability & Booking:</strong>
                <p className="text-slate-600 dark:text-slate-400 text-xs mt-0.5">Calendar slot picker, format choice (online/in-person), helper acceptance.</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold flex-shrink-0">
                4
              </span>
              <div>
                <strong className="text-slate-900 dark:text-white">Step-by-Step Explanation View:</strong>
                <p className="text-slate-600 dark:text-slate-400 text-xs mt-0.5">Numbered guidance, diagrams, follow-up thread, and helpful voting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Riskiest Assumption */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <Flame className="w-5 h-5 text-amber-500" />
          <h2>4. The Riskiest Assumption (To be Tested)</h2>
        </div>
        <div className="rounded-2xl border border-amber-300 bg-amber-50/50 p-5 shadow-sm dark:border-amber-900/40 dark:bg-amber-950/20 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
          <strong>The Core Hypothesis:</strong>
          <p className="mt-1">
            "Will capable student explainers actually volunteer their time outside classroom hours without monetary compensation, motivated primarily by mastery consolidation, clear availability boundaries, and peer recognition?"
          </p>
        </div>
      </section>

      {/* 5. What is Deliberately Excluded */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <AlertTriangle className="w-5 h-5 text-slate-500" />
          <h2>5. What is Deliberately Excluded in this Prototype</h2>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 text-xs sm:text-sm text-slate-700 dark:text-slate-400 space-y-2">
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Monetary payment gateways:</strong> Peer help in this model is academic and voluntary, not a freelance commercial service.</li>
            <li><strong>Production SSO authentication:</strong> Replaced by an instant 1-click Role Switcher (Student ↔ Helper) for frictionless usability testing.</li>
            <li><strong>Real-time WebRTC media servers:</strong> Video links are provided via demo room URLs.</li>
            <li><strong>Heavy University ERP integrations:</strong> Keeps the focus squarely on coursework doubt resolution.</li>
          </ul>
        </div>
      </section>

      {/* 6. Success Metrics for Future User Testing */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <Layers className="w-5 h-5 text-brand-600" />
          <h2>6. How Success Will Be Observed During Planned User Testing</h2>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 text-xs sm:text-sm text-slate-800 dark:text-slate-200 space-y-2">
          <ol className="list-decimal pl-5 space-y-1 text-slate-700 dark:text-slate-400">
            <li><strong>Task Completion Speed:</strong> Can a stuck student submit a structured question and find a matched helper in under 90 seconds?</li>
            <li><strong>Helper Willingness:</strong> Do peer explainers find the structured context ("What tried", "Where stuck") easier to answer than vague chat messages?</li>
            <li><strong>Clarity Rating:</strong> Percentage of explanation responses voted "Helpful" by students during evaluation trials.</li>
          </ol>
        </div>
      </section>

      {/* Quick Navigation to Interactive Demo */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setCurrentView('dashboard')}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-brand-500/20 hover:bg-brand-700"
        >
          <span>Return to Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
