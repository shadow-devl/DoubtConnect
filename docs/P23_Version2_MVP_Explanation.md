# P23 Version 2 MVP Explanation & Evaluation Brief
## INT335 Design Thinking Project — P23 "Stuck at Question Three" (Stage 4 Prototype)

---

## 1. Executive Summary

- **Problem:** Students regularly struggle to resolve coursework doubts outside classroom hours when professors and teaching assistants are unavailable.
- **Target Users:** University students seeking academic help and capable peer students who can explain academic concepts to peers.
- **Solution:** A structured, responsive academic platform (**DoubtConnect**) for submitting structured coursework doubts, discovering suitable peer helpers, requesting 1-on-1 assistance, and tracking doubt resolution.
- **Main Assumption Being Tested:**
  > *"Can a student who gets stuck on coursework find a suitable peer helper through a structured doubt-submission and helper-discovery process more easily than through existing informal channels?"*

---

## 2. Target Users

The platform is designed around two key university student roles:

### 2.1 The Stuck Student (Academic Help Seeker — e.g., Aarav Patel)
- 2nd-year undergraduate tackling coursework problem sets outside lecture hours (typically evening or night hours).
- Gets stuck on specific conceptual roadblocks (e.g., Question 3 of a problem set).
- Needs intuitive conceptual explanations and guided hints, not simply copied answers.
- Often hesitates to ask in large informal group chats due to fear of judgment or losing the question in social chatter.

### 2.2 The Capable Peer Explainer (Academic Peer Helper — e.g., Rohan Mehta)
- Senior or high-performing classmate with strong understanding in specific coursework subjects.
- Enjoys explaining concepts to reinforce their own mastery and build academic recognition.
- Needs clear boundaries over personal study time: requires control over availability toggles, structured time slots, and the ability to accept or decline requests without burnout.

---

## 3. Main Problem Being Solved

Outside classroom hours (e.g., 8:00 PM to midnight in dormitories and study halls), university students have limited options when stuck on coursework:
- **Instructor Unavailability:** Professors and TAs are offline until office hours, by which time assignments may be due or learning momentum is lost.
- **Informal Chat Inefficiencies:** WhatsApp, Discord, or Telegram groups are unstructured; academic questions are easily buried by casual conversation, lack problem context ("What have you tried?"), and generate duplicate inquiries.
- **Explainer Reluctance:** Knowledgeable peers avoid answering in broad group chats to avoid becoming overburdened by repeated direct messages.
- **Discovery Barrier:** Stuck students do not know which classmates are currently awake, available, and knowledgeable in that specific subject.

---

## 4. Core Features Implemented in Version 2

| Feature Area | Version 2 Capability | Addressed Usability Issue |
|---|---|---|
| **Structured Question Submission** | Coursework Subject dropdown, Specific Topic/Concept input with quick chips, detailed Roadblock input, what was tried, code snippet, urgency level, and anonymous posting toggle. | **I-03 (Topic Field Clarity)** |
| **Helper Availability & Discovery** | High-contrast availability badges (`Available Now`, `Available Tomorrow`, `Offline`), subject expertise tags, and **1-click time slot chips** directly on helper cards. | **I-01 (Prominent Availability)** |
| **Help Request Confirmation & Tracking** | Post-submission confirmation modal showing helper card, request summary, `Pending Explainer Confirmation` badge, next steps guide, and direct tracking button. | **I-02 (Clear Confirmation)** |
| **Guided Empty State Recovery** | Helpful recovery card when searches or filters yield zero results, offering: *"Reset All Filters"*, *"Show Available Online Helpers"*, and *"Post to Doubt Board"*. | **I-04 (Empty State Guidance)** |
| **Prominent Doubt Resolution** | Full-width Resolution & Feedback card placed directly beneath the peer explanation with `✓ Mark Doubt as Resolved` CTA and optional concept takeaway capture. | **I-05 (Visible Resolution Action)** |
| **New Feature: AI Helper** | Interactive, patient academic tutor powered by verified zero-cost OpenRouter models (`Baidu ERNIE / Flint / Nemotron`). Provides instant conceptual breakdowns when human peers are offline. | **New Academic Capability** |
| **Dual-Role Simulation** | Instant role toggle between Student Mode (*Aarav Patel*) and Helper Mode (*Rohan Mehta*) with live synchronized badges, queues, and persistent local state. | Usability & Evaluation |
| **Transparent Matching Suggestions** | Compatibility matching displaying transparent percentage scores and explicit *"Why recommended?"* criteria (subject expertise, BST topic focus, online status). | Discovery & Trust |
| **Active Doubt Lifecycle Stepper** | Visual progress pipeline on Student Dashboard (`Submitted` $\rightarrow$ `Matched` $\rightarrow$ `Booked` $\rightarrow$ `Answered` $\rightarrow$ `Resolved`). | Workflow Visibility |

---

## 5. Main Workflow

The complete end-to-end journey connects student and explainer seamlessly:

1. **Submit Doubt:** Student enters title, subject, specific topic, and what they have tried.
2. **Match & Discover:** Student views compatibility-matched explainers and compares availability directly via card badges and time slot chips.
3. **Request Help:** Student selects a slot and submits a 1-on-1 booking request with the doubt automatically attached.
4. **Confirm & Track:** Student receives a clear confirmation screen and navigates to Sessions to track the pending request.
5. **Helper Triage & Explain:** Explainer reviews the incoming queue in Helper Mode, accepts the request, and provides a structured step-by-step explanation.
6. **Clarify & Resolve:** Student reads the explanation, asks an inline follow-up, and clicks the prominent `✓ Mark Doubt as Resolved` card to complete the learning loop.

---

## 6. Risky Assumptions Being Tested

1. **Assumption 1 (Structured Form vs. Freeform Chat):** Students are willing to complete structured fields (Subject, Topic, What Tried, Where Stuck) rather than typing a messy sentence in a group chat, in exchange for higher-quality explanations.
2. **Assumption 2 (Peer Explainer Willingness):** Capable peers are motivated to help when provided with scheduling boundaries (controlled slots, accept/decline controls, and peer recognition credits) rather than unconstrained direct messages.
3. **Assumption 3 (Asynchronous & Short 1-on-1 Sessions):** A hybrid model offering both asynchronous step-by-step explanations and short 30-minute peer sessions satisfies outside-class academic needs without requiring heavy tutoring contracts.

---

## 7. What the Prototype Demonstrates vs. Simulated Functionality

### 7.1 What the Prototype Demonstrates (Real, Working Frontend Code)
- Complete, responsive web application operating on React 18, Vite, and Tailwind CSS.
- Real-time client-side search, multi-factor filtering, and mathematical matching algorithms.
- Full form validation, character counters, and dynamic topic chip population.
- Two-way role switching (Student $\leftrightarrow$ Helper) updating navigation, headers, and dashboards.
- Local browser state persistence (`localStorage`) retaining user-created doubts and session changes across page reloads.
- Accessible dark and light mode interface with high-contrast text and responsive layouts.

### 7.2 Simulated Functionality (Prototype Scope Boundaries)
- **Database & Networking:** State is maintained in browser memory and `localStorage` (`doubtconnect_state_v1`). Real multi-user live synchronization across different devices is simulated locally.
- **Video Call Infrastructure:** Meeting links generate standardized prototype URLs (`https://meet.doubtconnect.edu/live-...`) rather than running a production WebRTC media server.
- **Push Notification Gateway:** System notifications (e.g., booking alerts, answers) dispatch through a local event bus rather than external SMS or mobile APNS services.
- **Demonstration Roster:** Profiles for Aarav, Rohan, Priya, Karan, and Sneha represent realistic student archetypes for evaluation.

---

## 8. Limitations & Scope Constraints

- **Single-Browser Evaluation:** Because state is local, switching between Student and Helper is demonstrated using the built-in role switcher on one machine.
- **No Monetization / Commercial Tipping:** The platform is dedicated to voluntary academic peer support; payment gateways and paid tutoring features are deliberately excluded.
- **No Direct LMS Gradebook Sync:** The prototype focuses on peer conceptual understanding; university grading systems remain outside scope.

---

## 9. Future Scope (Post-INT335 Evolution)

1. **Multi-tenant Campus Integration:** University email authentication (`.edu` domain verification) and automated syllabus topic extraction.
2. **Interactive Canvas / Whiteboard:** Real-time peer drawing canvas for equation derivations and data structure pointer diagrams.
3. **Explainer Academic Credits:** Integrating verified peer-tutoring hours into university co-curricular transcripts and academic honors recognition.
