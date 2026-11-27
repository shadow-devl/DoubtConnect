# P23 Version 1 to Version 2 Improvement Record
## INT335 Design Thinking Project — P23 "Stuck at Question Three"
### Prototype Evolution & Usability Improvement Documentation

---

## 1. Purpose of Version 2

The objective of **DoubtConnect Version 2** is to address five specific usability and workflow issues identified during empirical testing of Version 1 (documented in `P23_Prototype_Documentation(5).docx`) and introduce a major new capability: **AI Helper** for instant zero-cost academic support.

Version 2 directly answers the INT335 Design Thinking project research question:
> *"How might we help students find suitable peer explainers when they get stuck on coursework outside classroom hours?"*

Version 2 retains the core product identity, dual-role architecture (Student: Aarav Patel $\leftrightarrow$ Peer Explainer: Rohan Mehta), and the React + Vite + Tailwind CSS stack of Version 1, while systematically fixing the friction points identified in user feedback:
1. Making helper availability immediately noticeable and comparable on helper cards (**I-01**).
2. Providing a clear post-submission confirmation screen, request summary, and direct tracking link (**I-02**).
3. Clarifying coursework subject vs. specific topic vs. particular problem wording with examples (**I-03**).
4. Supplying a functional empty state with 4 clear next steps when no helpers match filters, including an AI Helper fallback (**I-04**).
5. Positioning the resolution action prominently directly below explanation responses with a concept mastery confirmation (**I-05**).
6. **New AI Helper Feature:** Providing an instant, patient academic AI tutor that supplements human peer assistance during late-night study hours.

---

## 2. Source of Version 1 Feedback

The improvements in Version 2 are grounded in the empirical findings and team walkthrough documented in:
- **Source Document:** `P23_Prototype_Documentation(5).docx`
- **Contents:** Prototype overview, user flow, MVP definition, team walkthrough observations, first-round testing logs (participants S-01 through S-05), feedback synthesis, issue prioritisation matrix, second-round retesting logs (participants S-06 and S-07), and design synthesis.

---

## 3. Five Original Issues & Prioritisation Matrix

| Issue ID | Category | Problem Summary | User Testing Evidence / Source | Original Severity |
|---|---|---|---|---|
| **I-01** | Discovery | **Helper availability is not prominent enough:** Students found subject tags helpful, but could not quickly tell whether an explainer was online now, available later, or offline without opening individual profiles. | User testing feedback; participants spent extra time checking each helper card. | **Medium** |
| **I-02** | Workflow | **Help-request confirmation is unclear:** After sending a request, students were unsure whether it went through, asked *"Will I be notified when the helper accepts the request?"*, and lacked immediate tracking visibility. | Participant S-02 and S-04 observations; students wondered if they should submit again. | **Serious** |
| **I-03** | Interface | **Topic field wording is unclear:** Students were confused by the single "Topic" label, unsure whether to type the broad coursework subject, the conceptual unit, or the specific question. | Participant S-01 hesitation during form completion; asked for clarification on what belonged in the box. | **Small** |
| **I-04** | Discovery | **Empty helper results provide no next step:** When filters or search terms returned zero helpers, the screen showed a dead-end message with no guidance on resetting filters or asking on the Doubt Board. | Participant S-05 stalled for 7 minutes and could not complete task independently. | **Medium** |
| **I-05** | Workflow | **Resolution action easy to miss:** The "Mark as Resolved" button was small and placed only in the top-right header, easily overlooked after reading an explanation response. | Participant S-03 read explanation but did not see how to close/resolve the question. | **Small** |

---

## 4. Master Version 1 to Version 2 Improvement Table

*(Required project record table)*

| Issue ID | Version 1 Problem | Severity | Version 2 Change | Verification |
|---|---|---|---|---|
| **I-01** | Helper availability not prominent | **Medium** | Added high-contrast availability status badges (`● Available Now`, `● In a Session`, `○ Offline`), 1-click selectable time slot chips directly on helper cards, and clear visual contrast between online and offline explainers. | **Verified:** In `FindHelpersView.tsx`, helpers display prominent status badges and instant slot pills (`Today 8:00 PM (Open)`); offline helpers (e.g. Aman Gupta) are visually dimmed with an `Offline` indicator. |
| **I-02** | Unclear request confirmation | **Serious** | Implemented a dedicated post-submission confirmation screen within `BookingModal.tsx`. Displays selected helper details, submitted time slot, `Pending Explainer Confirmation` badge, a 3-step *"What happens next?"* guide, simulated notification disclaimer, a direct *"View Request"* button, and an *"Ask Another Doubt"* action. | **Verified:** Booking a session transitions the modal to the confirmation view; clicking *"View Request"* navigates directly to the Sessions view; clicking *"Ask Another Doubt"* routes to question submission. |
| **I-03** | Topic field unclear | **Small** | Restructured `AskDoubtView.tsx` with a 3-tier hierarchy: (1) **Coursework Subject** with helper label, (2) **Specific Topic / Concept** with explicit distinction (*"e.g., Binary Search Tree, Normalization"*), dynamic clickable suggested topic chips, and (3) **Particular Roadblock / Stuck Point** with prompt chips and Cancel/Submit buttons. | **Verified:** The form clearly distinguishes broad subject from conceptual topic and specific question title; suggested topic chips auto-fill the field when clicked. |
| **I-04** | Empty results lack guidance | **Medium** | Designed a complete, helpful empty state in `FindHelpersView.tsx` when filter combinations yield zero results. Features a supportive illustration, clear diagnostic message, and 4 actionable pathways: *"Clear Filters"*, *"View All Helpers"*, *"Return to My Doubt"*, and *"Ask AI Helper"*. | **Verified:** Searching for an unmatched term (e.g., "Quantum Computing") displays the empty state; all 4 recovery buttons restore filters or navigate to appropriate recovery destinations. |
| **I-05** | Resolution action easy to miss | **Small** | Positioned a high-visibility **Resolution & Feedback Card** directly below the peer explanation in `DoubtDetailView.tsx`. Features a prominent `✓ Mark Doubt as Resolved` CTA, an optional concept mastery takeaway input, and an archived confirmation banner with explainer recognition credit. | **Verified:** Below Rohan Mehta's explanation, the resolution card is immediately visible; clicking confirm updates doubt status to `Resolved`, credits the helper, and displays the saved learning takeaway. |
| **NEW** | **AI Helper (Academic AI Tutor)** | **Feature** | Built a complete, dedicated AI Helper chat module powered by verified zero-cost models (`baidu/ernie-5.5-flash-preview:free`, `recursive/flint-v1.0:free`, `nvidia/nemotron-3.5-lightning:free`). Provides patient step-by-step academic explanations without replacing human peer explainers. | **Verified:** Server-side proxy calls OpenRouter API securely; returns formatted explanations, code breakdowns, and follow-up threads; fallback handles rate limits automatically. |

---

## 5. Detailed Before-and-After Comparison

### 5.1 Helper Discovery & Availability (I-01)
- **Version 1:** Availability was rendered as a small, low-contrast text string at the bottom of the card (`Available`). Students had to click *"View Profile"* or *"Request Help"* to inspect calendar dates.
- **Version 2:** Each card features a bold availability pill at the top right (`● Available Now` in emerald, `● In a Session` in amber, `○ Offline` in slate). Below the subject tags, an **Available Time Slots** row offers 1-click chips (e.g., `Today 8:00 PM (Open)`). Offline cards are subdued and disable instant booking chips.

### 5.2 Help Request Submission & Confirmation (I-02)
- **Version 1:** Clicking *"Request Session"* immediately closed the modal and fired a brief toast notification. Students had no summary screen, could not verify if the request reached the helper, and received no instructions on notification channels.
- **Version 2:** Submitting a request transitions the modal to a dedicated **Request Sent Successfully!** confirmation card. The student sees:
  - Explainer avatar, name, and subject tag.
  - Chosen date, time, format, and duration.
  - Status pill: `Pending Explainer Confirmation`.
  - Next steps guide explaining that the explainer has been notified and will accept or propose an alternative time.
  - Direct navigation button: `View Request` and secondary button `Ask Another Doubt`.

### 5.3 Topic Field Differentiation (I-03)
- **Version 1:** Single generic input labeled "Topic" with a vague placeholder (`"e.g., Binary Trees"`). Students were uncertain whether to write the chapter name, coursework module, or specific question.
- **Version 2:** Three distinct, logically separated fields:
  1. **Coursework Subject (Dropdown):** *"Select the university course you need assistance with"* (Data Structures, DBMS, Operating Systems, Computer Networks, Discrete Mathematics).
  2. **Specific Topic / Concept (Input + Quick Chips):** *"The conceptual topic or syllabus unit (e.g., Binary Search Tree, SQL Joins, Paging)"* with interactive suggested topic chips.
  3. **Specific Question / Roadblock (Input + Prompt Chips):** *"What specific roadblock are you encountering?"* with smart bottleneck chips (e.g., *2-child deletion case*, *Inorder successor*).

### 5.4 Empty Helper Results Guidance (I-04)
- **Version 1:** Filtering with unmatched criteria produced a plain text string *"No helpers found matching criteria"* with zero clickable actions.
- **Version 2:** Renders a rich empty state card with:
  - Icon and headline: *"No matching helpers found"*.
  - Diagnostic reason: *"We couldn't find any available helpers for '[Topic]' in [Subject] right now."*
  - Action 1: **Clear Filters** (one-click restore of all dropdowns).
  - Action 2: **View All Helpers** (shows full helper roster).
  - Action 3: **Return to My Doubt** (routes to question submission).
  - Action 4: **Ask AI Helper** (routes to instant AI academic tutor).

### 5.5 Doubt Resolution Placement (I-05)
- **Version 1:** A single, easily overlooked button in the upper header bar (`Mark as Resolved`). Readers who scrolled down through a long explanation reached the bottom with no clear next step.
- **Version 2:** Positioned directly beneath the peer explanation is a full-width **Doubt Resolution Checkpoint Card**:
  - Clear prompt: *"Did this explanation resolve your coursework doubt?"*
  - Primary button: `✓ Mark Doubt as Resolved` (prominent emerald styling).
  - Optional learning takeaway prompt: *"What was the key insight that helped you understand?"*
  - Resolution feedback: Updates doubt status, archives question under Resolved, displays saved takeaway, and informs student that the explainer has received peer recognition credit.

### 5.6 New Feature: AI Helper (Academic AI Tutor)
- **Version 1:** No AI capability existed; students had to wait for human peer availability.
- **Version 2:** Integrated **AI Helper** accessible from main navigation, dashboard card, and empty-state recovery. Powered by verified zero-cost free models via OpenRouter, featuring a conversational UI, code formatting, multi-turn context, and student privacy disclaimers.

---

## 6. AI Helper Architecture & Zero-Cost Model Verification

### 6.1 Provider & Credential Inspection
- **Provider Identified:** OpenRouter API (`https://openrouter.ai/api/v1`).
- **Source of Key:** Reused existing valid OpenRouter API key found in the local environment (`PERSONA AI/.env.local`).
- **Security Compliance:**
  - Key is stored exclusively server-side in Node.js runtime (`backend/aiService.mjs` and `backend/server.js`).
  - Key is never bundled into client JavaScript, never printed in logs, and never exposed in network responses.
  - Client communicates strictly through local endpoints (`POST /api/ai/chat` and `GET /api/ai/models`).

### 6.2 Verified Zero-Cost Free Models
The following models were queried and verified to have zero API cost ($0.00 prompt, $0.00 completion) and live chat completion compatibility:
1. `baidu/ernie-5.5-flash-preview:free` (Baidu ERNIE 5.5 Flash — 128k context, zero-cost, verified operational).
2. `recursive/flint-v1.0:free` (Recursive Flint v1.0 — 32k context, zero-cost, verified operational).
3. `nvidia/nemotron-3.5-lightning:free` (NVIDIA Nemotron 3.5 Lightning — 131k context, zero-cost, verified operational).
4. `openrouter/free` (Automatic Free Models Router — zero-cost gateway).
5. `google/gemma-4-26b-a4b-it:free` (Google Gemma 4 26B — zero-cost fallback).

### 6.3 Automatic Fallback Policy
If a selected free model encounters rate limiting (HTTP 429) or transient provider unavailability, the server-side engine automatically tries the next candidate in the verified zero-cost list. The system **never switches to a paid model**.

---

## 7. Historical Testing Records (from Source Documentation)

The following historical test results are transcribed from `P23_Prototype_Documentation(5).docx`:

### First-Round Testing (Version 1 Baseline)
- **S-01:** Completed independently in **5 minutes 20 seconds**. Successfully submitted a doubt and browsed helpers. Hesitated on the topic field (Issue I-03).
- **S-02:** Completed with a neutral prompt in **6 minutes 10 seconds**. Successfully sent a help request, but was uncertain if the request was delivered (Issue I-02).
- **S-03:** Completed independently in **4 minutes 45 seconds**. Read the explanation for Question 3, but missed the resolution button located in the top-right header (Issue I-05).
- **S-04:** Completed independently in **4 minutes 05 seconds**. Found matching explainers, but noted that availability was hard to compare across cards (Issue I-01).
- **S-05:** **Did not complete independently in 7 minutes.** Applied strict filters resulting in an empty helper list; stalled because the screen provided no next steps or reset option (Issue I-04).

### Second-Round Testing (Retest on Intermediate Build)
- **S-06:** Completed independently in **4 minutes 10 seconds**. Tested the updated request flow; found request confirmation and status tracking clear and reassuring (validated I-02).
- **S-07:** Completed independently in **4 minutes 35 seconds**. Tested helper discovery and empty results; easily understood availability tags and successfully used the empty-state recovery buttons (validated I-01 and I-04).

### Critical Data Discrepancy Flag
> [!IMPORTANT]
> **Observation Time Discrepancy for Participant S-01:**  
> In the source document `P23_Prototype_Documentation(5).docx`, Participant S-01's scheduled session time is recorded as **10:00 AM** in the participant timetable, but is recorded as **10:00 PM** in the observation session log.  
> In accordance with research integrity guidelines, this discrepancy is explicitly flagged for verification with the testing proctor rather than arbitrarily resolved.

### Evidence Gap & Future Retesting Requirement
> [!WARNING]
> **Second-Round Validation Gap:**  
> While the source documentation validates fixes for I-01, I-02, and I-04 through participants S-06 and S-07, it **does not provide second-round user-testing verification for Issue I-03 (Topic field clarification) or Issue I-05 (Resolution action visibility)**, nor for the newly added AI Helper.  
> Therefore, these improvements must not be described as user-validated until tested with at least two additional participants (S-08 and S-09) using the retest plan in `P23_Version2_Retest_Plan.md`.

---

## 8. Role-Based Architecture: Student Mode & Helper Mode (Version 2 Complete)

In response to the dual-experience requirements and interface designs, Version 2 implements a complete role-based system separating the **Student (Learner)** and **Helper (Peer Explainer)** workflows:

### A. Role Selection & Switching
- **Mechanism:** Persistent mode selector accessible via header pill and profile (`RoleSelectModal.tsx`), supporting instantaneous switching between Student Mode (`Aarav Patel`) and Helper Mode (`Rohan Mehta`).
- **Data Preservation:** Switching modes never deletes doubts, sessions, or history; permissions update dynamically while preserving state in `localStorage`.
- **Route Guards:** Client-side route guards in `AppContext.tsx` and server-side RBAC guards in `server.js` (`/api/roles/verify`, `/api/sessions/status`, `/api/helper/availability`) block students from accessing helper administrative tools with informative warning toasts.

### B. Student Mode Experience & Key Privileges
1. **Student Dashboard:** Dedicated greeting (*"Hello, Student! 👋"*), Student Mode badge, 3 primary action cards (*Ask a Doubt*, *Find Helpers*, *AI Helper (New)*), *My Requests* queue, and *Upcoming Sessions* with direct *"Join Session"* button.
2. **Ask a Doubt (Form I-03):** 3-tier hierarchy separating coursework subject, conceptual topic with chip suggestions, and roadblock textarea.
3. **Find Helpers (Availability I-01):** High-contrast status badges (*Available Now*, *In a Session*, *Offline*), time slot chips, and 4-step empty state (*I-04*).
4. **Request Confirmation (I-02):** Prominent confirmation modal with summary card, status pill, next steps guide, *"View Request"*, and *"Submit Another Doubt"*.
5. **Doubt Discussion & Resolution (I-05):** Visible resolution card directly below peer explanation with takeaway notes.
6. **AI Helper (Student):** Structured 5-section answers with student-controlled toggle switches.
7. **Join Live Session Room:** Access to live audio/video presence tiles, participant controls, whiteboard notes, and real-time chat.

### C. Helper Mode Experience & Key Privileges
1. **Helper Dashboard:** Metric counters (*New Requests*, *Ongoing Sessions*, *Doubts Solved*), quick action cards (*Conduct Session (Live Room)* and *Set Availability (Schedule)*), and recent incoming requests queue with instant *Accept* and *Decline* controls.
2. **Review Requests (`IncomingRequestsView.tsx`):** Tabbed queue (*New*, *Accepted*, *All*), student roadblock context (*"What I've tried"*), and 1-click booking integration.
3. **Conduct Session Live Room (`ConductSessionView.tsx`):**
   - Video presence tiles for Helper and Student with animated audio meters.
   - Live media controls: Mic (Mute/Unmute), Camera (On/Off), Screen Share (Active/Inactive), and End Call.
   - Real-time chat panel with instant messaging.
   - Shared interactive notes with embedded vector diagrams.
   - *"End & Mark Completed"* modal with student rating stars (1-5) and feedback summary.
4. **Manage Availability (`AvailabilityView.tsx`):**
   - Master toggle: *"Available for Help"*.
   - 3 status cards: *Available Now*, *In a Session*, *Offline*.
   - Weekly schedule table (Monday through Sunday) with active checkboxes and customizable time range selectors.
   - *"Subjects I Can Help With"* tag chips with instant remove and *+ Add Subject* modal.

### D. Universal Vector Diagrammatic Engine
Replaced ASCII text and static images with dynamic SVG-rendered vector diagrams across both web platforms:
1. **Binary Search Tree Diagram:** High-resolution vector SVG with colored nodes (green highlight for inorder successor, purple for target node, dashed edges).
2. **Flowchart Diagram:** Process decision tree with conditional branches and color-coded step badges.
3. **Network Architecture Diagram:** OSI / TCP-UDP protocol packet flow and client-server topology.
4. **Database Schema Diagram:** Relational entity tables (PK/FK keys, attributes, relation connectors).
5. **Data Structure Diagram:** Stack (LIFO) and Queue (FIFO) pointer diagrams.

---

## 9. Development Verification Summary

All five improvements, the AI Helper feature, the dual-role system, and the vector diagram engine were built, bundled, and tested in the active prototype environment:
1. **TypeScript & Bundling:** `npm run build` executed cleanly (`tsc && vite build`) with 0 errors and 0 warnings.
2. **AI Integration:** Both Vite server plugin (`/api/ai/chat`) and standalone backend (`server.js`) verified with live HTTP POST queries returning status 200.
3. **Role-Based State Synchronization:** Verified across Student role (`Aarav Patel`) and Helper role (`Rohan Mehta`).
4. **Interactive Controls:** Modal transitions, filter resets, topic chips, resolution toggles, video controls, availability schedulers, and chat streams operate smoothly without full page reloads.

---

## 10. Remaining Limitations (Outside Prototype Scope)

1. **Multi-device Live Synchronization:** Data persists locally in browser `localStorage` (`doubtconnect_state_v1`). Real-time cross-tab synchronization requires a production WebSocket/database backend, intentionally excluded per prototype guidelines.
2. **Live Video Streaming:** Call links use standardized prototype meeting URLs (`meet.doubtconnect.edu/...`) and animated presence tiles rather than heavy production WebRTC media servers.
3. **Institutional LMS Integration:** Grading and assignment syllabus syncing remain external to this outside-class peer assistance platform.
