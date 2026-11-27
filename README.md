# DoubtConnect Version 2 — Peer-to-Peer Academic Doubt-Resolution Platform

> **INT335 Design Thinking Project (P23 — "Stuck at Question Three")**  
> *Research Direction:* "How might we help students find suitable peer explainers when they get stuck on coursework outside classroom hours?"  
> *Version:* **Version 2.0 (Evidence-Based Prototype Improvement + AI Helper)**

DoubtConnect is a modern, responsive academic peer-help web application designed for university students who encounter conceptual roadblocks during late-night study hours and need assistance from available, capable peers.

Version 2 directly incorporates user testing feedback from the initial 7 participant evaluations (Issues I-01 through I-05) and introduces the new **AI Helper** for instant, structured academic support outside human peer availability windows.

---

## 📸 Implemented Screens Overview (Version 2 Design System)

The prototype includes 10 fully responsive, interactive screens matching the project specifications:

1. **Student Dashboard:** Personalized student overview, 3 primary action cards (*Ask a Doubt*, *Find Helpers*, and *AI Helper* with `New` pill), open questions tracking, upcoming sessions, and recommended helpers.
2. **Find Helpers (I-01, I-04):** Helper discovery directory with live availability badges (`● Available Now`, `● In a Session`, `○ Offline`), 1-click time slot chips, multi-criteria filters, and 4-action empty-state recovery.
3. **Ask a Coursework Doubt (I-03):** 3-tier structured form (Subject dropdown, Specific Topic with quick-tag chips, Question Roadblock description), example placeholders, Cancel button, and helper guidance.
4. **Matching Suggestions:** Transparent compatibility scoring engine displaying "Why recommended?" rationale (Subject expertise, topic alignment, availability).
5. **Doubt Detail & Responses (I-05):** Conceptual explanation view featuring step-by-step guidance, diagrams, helpful voting, follow-up Q&A threads, and a prominent **Mark as Resolved** checkpoint directly below the explanation.
6. **Helper Dashboard:** Explainer perspective with availability toggle (`Available` / `Unavailable`), 4 core metrics, incoming help requests review queue, and today's sessions list.
7. **Availability & Booking (I-02):** Interactive calendar date selector, available slot pills, format toggle (Online / In-person), duration picker, and a dedicated **Post-Submission Confirmation Card** with status and next steps.
8. **My Doubts & Tracking:** Student's question lifecycle tracker with status tabs (*All*, *Open*, *In Progress*, *Answered*, *Resolved*) and timeline indicators.
9. **Doubt Board:** Community question board categorized by subject with real-time filtering, search, and volunteer explanation triggers.
10. **AI Helper (New Feature - 7 Screen States):** Instant, structured academic answers with student-controlled toggle sections, colorful syntax highlighting, sleek black containers, and zero-cost model fallback.

---

## 🤖 AI Helper — 7 Key Screen States & Answer Controls

The AI Helper provides instant coursework explanations without unnecessary AI fluff:

- **Screen 1 (Landing / Welcome):** Mascot illustration with diploma cap and floating academic symbols (`</>`, `Σ`, `📖`, `⚙`), 4 feature cards, and `💬 Ask a Question` CTA.
- **Screen 2 (Chat Interface & Toggle Options):** Header with `+ New Chat` and settings shortcut, plus the *"Choose answer sections (turn on/off)"* card with 5 toggle switches.
- **Screen 3 (Complete Answer — Coding Question):** 5 distinct accordion containers with collapse/expand chevrons:
  1. *Question & Question Explanation*
  2. *Logic, Strategy & Answer*
  3. *Pseudocode (coding questions only)*
  4. *Complete Answer / Code* (with colorful syntax highlighting on `#0B0F19` black background)
  5. *Answer Explanation & Code Execution Flow*
- **Screen 4 (Answer with Some Sections Disabled):** When sections (e.g. Pseudocode or Flow) are toggled off by the student, they are omitted from both the prompt and output.
- **Screen 5 (Non-Coding / Theoretical Answer):** Automatically skips coding-specific sections and formats comparison tables and conceptual explanations.
- **Screen 6 (Ordinary Conversational Answer):** Direct conversational bubble without forced section containers for general study tips or greetings.
- **Screen 7 (Settings / Default Preferences):** Dedicated settings screen with section defaults, *"Remember my last selection"* persistence, and default programming language selection.

---

## 🎨 Universal Academic Diagram Engine (Colourful & Interactive)

Replaces unstyled raw ASCII text with high-definition, responsive vector (SVG) diagrams across all coursework subjects:

1. **🌳 Trees & Hierarchies (Binary Search Tree Deletion):**
   - High-contrast glowing nodes with gradient fills (Target in Rose, Inorder Successor in Amber, Replaced in Emerald, standard nodes in Sky Blue).
   - Step-by-step interactive walkthrough (Steps 1–4) with directional branch lines and deletion explanations matching the INT335 P23 design mockup.
2. **⚡ Network Protocols (TCP 3-Way Handshake):**
   - Client and Server host timelines with animated directional arrows for `SYN (Seq=100)`, `SYN+ACK (Seq=300, Ack=101)`, and `ACK (Ack=301)`.
   - Packet inspector displaying control flags, sequence/acknowledgment numbers, and RTT.
3. **📊 OS & Systems Architecture (Process States & Gantt Chart):**
   - Process lifecycle pipeline (`New` $\rightarrow$ `Ready` $\rightleftarrows$ `Running` $\rightarrow$ `Terminated`, with `Wait I/O` loop).
   - Preemptive SJF / SRTF Gantt chart with average waiting time mathematical breakdown.
4. **🗄️ Relational Databases (SQL Joins Venn Diagram):**
   - Interactive join type switcher (`LEFT JOIN`, `INNER JOIN`, `RIGHT JOIN`, `FULL OUTER JOIN`) with dynamic SVG circle shading and WHERE clause pitfall warnings.
5. **🔢 Data Structures (Two-Pointer Array & Call Stack vs Queue):**
   - Vector array cells with index markers, low/high pointer arrows, and in-place swap animations.
   - LIFO call stack canister vs FIFO queue horizontal buffer.
6. **Universal Features:**
   - Multi-tab view: *Interactive Diagram*, *Key Concepts & Invariants*, and *Raw ASCII Code*.
   - Zoom controls (+/-), reset, expanded fullscreen modal, and clipboard copy.
   - Seamlessly integrated into Doubt Explanations ([`DoubtDetailView.tsx`](file:///c:/Users/tanik_ah1chkj/Documents/PROJECTS/PROTOTYPE/frontend/src/app/doubt-board/DoubtDetailView.tsx)), AI Helper Section 5 ([`AIHelperView.tsx`](file:///c:/Users/tanik_ah1chkj/Documents/PROJECTS/PROTOTYPE/frontend/src/app/ai-helper/AIHelperView.tsx)), and the Peer Explainer composer ([`AnswerDoubtModal.tsx`](file:///c:/Users/tanik_ah1chkj/Documents/PROJECTS/PROTOTYPE/frontend/src/components/doubts/AnswerDoubtModal.tsx)).

---

## 🎯 Version 2 Usability Improvements (I-01 through I-05)

| Issue ID | Participant Problem (Version 1) | Version 2 Implementation | Verified State |
| :--- | :--- | :--- | :--- |
| **I-01** | Unclear helper availability; booking unavailable slots | Live status badges (`● Available Now`, `● In a Session`, `○ Offline`) + 1-click slot chips on helper cards. | ✅ Resolved |
| **I-02** | Confusing request submission without clear confirmation | Dedicated confirmation card displaying helper summary, `Status: Pending`, next steps guide, and action buttons. | ✅ Resolved |
| **I-03** | Ambiguous question form labels causing confusion | 3-tier hierarchy (*Subject* $\rightarrow$ *Specific Topic* $\rightarrow$ *Your Question*), helper text, example chips, and Cancel button. | ✅ Resolved |
| **I-04** | Dead-end empty search results with no recovery actions | 4-button recovery empty state: *Clear Filters*, *View All Helpers*, *Return to My Doubt*, and *Ask AI Helper*. | ✅ Resolved |
| **I-05** | Resolution action buried at top right corner | Prominent "Mark as Resolved" checkpoint card placed directly below the explanation with takeaway capture. | ✅ Resolved |

---

## 🚀 Running the Project Locally

### Prerequisites
- Node.js (v18.0.0 or later)
- npm or pnpm

### Option 1: Frontend Development Server (Recommended)
The Vite development server comes with the AI Helper proxy API built-in:
```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Start the local Vite development server
npm run dev
```
The application will open at **`http://localhost:3000`**.

### Option 2: Standalone Backend Server (Optional)
If running the standalone Node.js HTTP server for API testing:
```bash
# In the backend directory:
node backend/server.js
```
The backend runs on port 5000 with endpoints `/api/ai/chat`, `/api/ai/models`, and `/api/health`.

---

## 📚 Version 2 Design Thinking Documentation

Detailed documentation files are available in the [`docs/`](file:///c:/Users/tanik_ah1chkj/Documents/PROJECTS/PROTOTYPE/docs) directory:
- [`P23_Version1_to_Version2_Improvement_Record.md`](file:///c:/Users/tanik_ah1chkj/Documents/PROJECTS/PROTOTYPE/docs/P23_Version1_to_Version2_Improvement_Record.md) — Master improvement matrix, historical logs (S-01 to S-07), and model verification.
- [`P23_Version2_User_Flow.md`](file:///c:/Users/tanik_ah1chkj/Documents/PROJECTS/PROTOTYPE/docs/P23_Version2_User_Flow.md) — Complete user flows (Flows A through E) and Helper workflow.
- [`P23_Version2_MVP_Explanation.md`](file:///c:/Users/tanik_ah1chkj/Documents/PROJECTS/PROTOTYPE/docs/P23_Version2_MVP_Explanation.md) — Problem statement, target personas, assumptions, and AI Helper role.
- [`P23_Version2_Retest_Plan.md`](file:///c:/Users/tanik_ah1chkj/Documents/PROJECTS/PROTOTYPE/docs/P23_Version2_Retest_Plan.md) — 6-task retesting protocol and blank log sheets for participants S-08 and S-09.
- [`P23_Version2_Development_Test_Report.md`](file:///c:/Users/tanik_ah1chkj/Documents/PROJECTS/PROTOTYPE/docs/P23_Version2_Development_Test_Report.md) — 26 developer verification test cases across all features.

---

## 🔄 The 6 Required End-to-End Workflows (Ready to Demo)

1. **Workflow A (Ask a Doubt):** Dashboard $\rightarrow$ Click *Ask a Doubt* $\rightarrow$ Submit details $\rightarrow$ Saved to *My Doubts* $\rightarrow$ Automatically redirects to *Matching Suggestions*.
2. **Workflow B (Find a Helper):** *Find Helpers* $\rightarrow$ Filter by *Data Structures* & *Available* $\rightarrow$ Open *Rohan Mehta's* Profile $\rightarrow$ Click *Book Help Session*.
3. **Workflow C (Transparent Matching):** View matched helpers with clear compatibility percentages and explanation bullets.
4. **Workflow D (Helper Explains):** Toggle to **Helper Mode** $\rightarrow$ *Helper Dashboard* $\rightarrow$ Click *Review* on incoming request $\rightarrow$ Submit structured explanation $\rightarrow$ Student sees answer.
5. **Workflow E (Session Booking & Acceptance):** Student books slot $\rightarrow$ Helper opens *Sessions* and clicks *Accept Booking* $\rightarrow$ Session confirmed for both users.
6. **Workflow F (Doubt Resolution):** Student opens doubt $\rightarrow$ Reads explanation $\rightarrow$ Votes *Helpful* $\rightarrow$ Clicks *Mark as Resolved*.

---

## 🎭 User Roles & Demonstration Mode

- **Student Mode:** Explores as **Aarav Patel** (2nd Year B.Tech CSE).
- **Helper Mode:** Explores as **Rohan Mehta** (3rd Year B.Tech CSE, 4.8 Rating).
- **One-Click Switcher:** Switch roles anytime using the toggle switch at the bottom of the sidebar or the header pill.
- **Reset Demo Data:** Click the **Reset Demo** button in the header at any time to restore the initial sample dataset.

---

## 📊 Feature Classification

### Implemented Features (Working Code & UI)
- Fully responsive layout (Desktop sidebar, mobile hamburger drawer, mobile bottom bar)
- Dark and Light theme toggle with instant stylesheet synchronization
- Working question submission with validation and character counter
- Real-time client-side search across subjects, topics, and question text
- Multi-criteria filtering by subject category, availability, and session format
- Transparent compatibility matching algorithm
- Interactive calendar date picker and time slot selection
- Session lifecycle management (Pending, Accepted, Completed, Declined)
- Interactive helpful voting counter
- Threaded follow-up discussion comments
- Toast feedback notifications on every user action
- Notification center with unread counters and interactive read states
- Local storage persistence preserving changes across page reloads
- One-click demo data reset

### Simulated Features (Prototype State)
- Local mock helper and doubt records (clearly labeled sample data)
- Meeting room URLs (simulated video room links)
- Local notification dispatching (simulating server push)

### Deliberately Excluded Features
- Payment gateways and monetary tipping (voluntary peer model)
- Heavy production SSO / SMS authentication
- Production WebRTC video media servers
- University ERP gradebook syncing

---

## 👥 Dual-Role Platform: Student Mode & Helper Mode (Version 2)

DoubtConnect Version 2 implements a complete role-based architecture separating the student experience from the peer-explainer experience while preserving single-account state:

### 1. Mode Switching & Role Selection (`RoleSelectModal.tsx`)
- Available from header mode pill and profile view.
- Supports instant switching between **Student Mode** (Aarav Patel) and **Helper Mode** (Rohan Mehta).
- Persisted automatically in browser `localStorage`.
- All questions, bookings, sessions, and histories are preserved across mode switches without data loss.

### 2. Student Mode Experience
- **Dashboard (`DashboardView.tsx`):** Header greeting, Student Mode badge, 3 primary cards (*Ask a Doubt*, *Find Helpers*, *AI Helper*), active open doubts, and upcoming sessions with 1-click *"Join Session"* CTA.
- **Ask a Doubt (`AskDoubtView.tsx`):** 3-tier form with subject, conceptual topic suggestion chips, roadblock context, and Cancel/Submit buttons (Addresses I-03).
- **Find Helpers (`FindHelpersView.tsx`):** Compare explainers with live availability indicators (*Available Now*, *In a Session*, *Offline*), direct time slot chips, and 4-action empty-state recovery (Addresses I-01, I-04).
- **Request Confirmation (`BookingModal.tsx`):** Detailed confirmation screen with helper summary card, pending status, next steps guide, *"View Request"*, and *"Submit Another Doubt"* (Addresses I-02).
- **My Requests (`MyDoubtsView.tsx`):** Status filtering tabs (*All*, *Pending*, *In Progress*, *Answered*, *Resolved*) and step-by-step progress tracking.
- **Doubt Discussion & Resolution (`DoubtDetailView.tsx`):** Interactive peer explanation with embedded vector diagrams and a prominent *"Mark as Resolved"* button (Addresses I-05).
- **Join Live Session (`ConductSessionView.tsx`):** Participant video tiles with mic/camera controls, live chat, and shared notes.

### 3. Helper Mode Experience
- **Helper Dashboard (`HelperDashboardView.tsx`):** Status indicator (*Available Now* switch), 3 metric cards (*New Requests*, *Ongoing Sessions*, *Doubts Solved*), 2 quick action cards (*Conduct Session* & *Set Availability*), and incoming requests queue with instant *Accept* and *Decline* buttons.
- **Review Requests (`IncomingRequestsView.tsx`):** Filter by *New*, *Accepted*, *All*; view student roadblock descriptions and schedule sessions in 1 click.
- **Live Conduct Session Room (`ConductSessionView.tsx`):**
  - Interactive video tiles for Helper & Student with active audio pulse animations.
  - In-meeting controls: Mic Mute/Unmute, Camera On/Off, Screen Share On/Off, and Leave.
  - Live chat thread with instantaneous messaging.
  - Shared whiteboard notes with embedded vector diagrams.
  - *"End & Mark Completed"* action with student rating stars (1–5) and feedback notes.
- **Manage Availability (`AvailabilityView.tsx`):**
  - Master toggle switch: *"Available for Help"*.
  - Status options: *Available Now*, *In a Session*, *Offline*.
  - Weekly Schedule table (Mon–Sun) with active day checkboxes and time range pickers.
  - *"Subjects I Can Help With"* tag chips with remove and *+ Add Subject* input.

---

## 📁 Project Architecture & Clean Boundaries

```text
PROTOTYPE/
├── frontend/
│   ├── src/
│   │   ├── app/              # 9 primary screen views (Dashboard, Helpers, Doubts, etc.)
│   │   ├── components/       # Layout (Navbar, Sidebar), Modals (Booking, Profile, Answer)
│   │   ├── context/          # AppContext managing dual-role state & localStorage
│   │   ├── data/             # Rich demonstration data matching the UI mockup
│   │   ├── styles/           # Tailwind CSS tokens & dark theme rules
│   │   ├── utils/            # Matching algorithm & scoring logic
│   │   ├── App.tsx           # Main application routing container
│   │   └── main.tsx          # React application root
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── shared/
│   ├── types/                # Domain TypeScript definitions (Helper, Doubt, Session)
│   └── constants/            # Subject categories, topics mapping, user definitions
├── docs/
│   ├── architecture/         # MVP Explanation & Design Thinking Brief
│   └── user-flows/           # Mermaid diagrams & workflow walkthrough
└── README.md
```
