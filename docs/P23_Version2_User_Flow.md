# P23 Version 2 User Flow & Journey Maps
## INT335 Design Thinking Project — P23 "Stuck at Question Three"
### Prototype Version 2 Implemented Workflows

---

## 1. High-Level Improved Architecture Flow

The complete DoubtConnect Version 2 architecture connects the student's need for coursework clarification outside classroom hours with available peer explainers and the new zero-cost AI Helper:

```mermaid
flowchart TD
    subgraph StudentEntry["Student Entry Point (Aarav Patel)"]
        Dash["Student Dashboard<br/><i>3 Clear Entry Cards & Active Stepper</i>"]
    end

    subgraph FlowA["Flow A: Submit a Coursework Doubt (Issue I-03)"]
        Dash -->|Card 1: Ask a Doubt| A1["Ask a Coursework Doubt Form<br/><i>Subject, Topic & Roadblock separated with examples</i>"]
        A1 --> A2["Submit Doubt & Form Validation"]
        A2 --> A3["Matching Suggestions Screen<br/><i>Compatibility scores & why recommended</i>"]
    end

    subgraph FlowB["Flow B: Find a Human Peer Helper (Issue I-01 & I-02)"]
        Dash -->|Card 2: Find Helpers| B1["Find Helpers Directory<br/><i>Subject, Topic & Availability filters</i>"]
        B1 --> B2["Compare Availability Status<br/><i>Available Now, In a Session, Offline + 1-click slot chips</i>"]
        B2 --> B3["Open Booking Modal & Select Slot"]
        B3 --> B4["Submit Help Request"]
        B4 --> B5["Dedicated Confirmation Screen (I-02)<br/><i>Summary, Pending badge, Next steps & View Request</i>"]
        B5 --> B6["Track Request in Sessions View"]
    end

    subgraph FlowC["Flow C: No Helper Available Recovery (Issue I-04)"]
        B1 -->|Filter yields 0 results| C1["Helpful Empty State Card"]
        C1 -->|Action 1| C2["Clear Filters / View All Helpers"]
        C1 -->|Action 2| C3["Return to My Doubt"]
        C1 -->|Action 3| C4["Ask AI Helper for Instant Explanation"]
    end

    subgraph FlowD["Flow D: Resolve a Coursework Doubt (Issue I-05)"]
        D1["My Requests / Doubt Board"] --> D2["Open Answered Request (BST Deletion)"]
        D2 --> D3["Read Structured Intuition & ASCII Diagram"]
        D3 --> D4["Threaded Clarification Follow-up"]
        D4 --> D5["Prominent Resolution Card (I-05)<br/><i>✓ Mark Doubt as Resolved directly below response</i>"]
        D5 --> D6["Confirm Concept Mastery & Record Takeaway"]
        D6 --> D7(["Status Updated to Resolved & Archived"])
    end

    subgraph FlowE["Flow E: Student Uses AI Helper (New Feature)"]
        Dash -->|Card 3: AI Helper| E1["AI Helper Academic Tutor View"]
        E1 --> E2["Select Starter Prompt or Type Question"]
        E2 --> E3["Receive Step-by-Step Explanation<br/><i>Verified free model with automatic fallback</i>"]
        E3 --> E4["Ask Follow-up Questions in Thread"]
        E4 --> E5["Option: New Conversation / Clear Chat"]
        C4 --> E1
    end

    subgraph HelperJourney["Peer Explainer Workflow (Rohan Mehta)"]
        H1["Helper Dashboard<br/><i>Set availability toggle & review requests</i>"] --> H2["Review Incoming Requests Queue"]
        H2 --> H3["Open Attached Doubt Context & Code"]
        H3 --> H4["Accept Session or Submit Structured Explanation"]
        H4 --> H5["Answer Clarification Follow-up Questions"]
        H5 --> H6["Receive Peer Recognition Credits on Resolution"]
    end

    B4 -. "Dispatches Request Notification" .-> H1
    H4 -. "Delivers Explanation / Confirms Meeting" .-> D2
    D5 -. "Awards Helper Recognition" .-> H6
```

---

## 2. Five Required Version 2 User Flows (Detailed Walkthrough)

### Flow A: Student Submits a Doubt
**Path:** `Dashboard → Ask a Doubt → Fill Form → Submit → Matching Suggestions → View Request`
1. **Dashboard Entry:** Student arrives at Dashboard and clicks the gradient **Ask a Doubt** card (*"Submit your question and get help from peers"*).
2. **Clearer Form (Issue I-03 Fix):**
   - **Subject:** Chooses course from dropdown (*Data Structures*) with helper label: *"e.g. Data Structures, Operating Systems, Database Systems"*.
   - **Topic:** Enters conceptual chapter (*Binary Search Tree Deletion*) with suggested topic chips.
   - **Your Question:** Types the specific conceptual roadblock (*"I understand the deletion steps in theory, but I'm confused about what happens when the node has two children. Can you explain it with an example?"*).
   - Enters what was tried, where stuck, optional code snippet, and anonymous posting preference.
3. **Submit Action:** Student clicks **Submit Doubt** (or **Cancel** to abort).
4. **Outcome:** System validates inputs, dispatches `createDoubt()`, shows confirmation toast, and navigates to compatibility-matched explainers.

---

### Flow B: Student Finds a Human Helper
**Path:** `Dashboard → Find Helpers → Filter by Subject/Topic/Availability → View Helper → Request Help → Track Request`
1. **Browse Helpers:** Student clicks **Find Helpers** on Dashboard or sidebar.
2. **Availability Comparison (Issue I-01 Fix):**
   - Each card displays high-contrast badges: `● Available Now` (emerald), `● In a Session` (amber), or `○ Offline` (slate).
   - Available time slots are rendered as 1-click selectable chips (`Today 8:00 PM (Open)`).
   - Offline helpers (e.g. Aman Gupta) are visually dimmed with an `Offline` indicator.
3. **Request Help:** Student clicks `Today 8:00 PM (Open)` on Rohan Mehta's card to launch `BookingModal`.
4. **Submit Request:** Selects date, time, format (*Online Meeting*), and confirms.
5. **Clear Confirmation (Issue I-02 Fix):**
   - Dedicated confirmation card displays:
     - Helper avatar, name, and subject specialty.
     - Submitted doubt summary (*Binary Search Tree Deletion*).
     - Current status: `● Pending Explainer Confirmation`.
     - 3-step *"What happens next?"* callout box.
     - Two clear actions: `View Request` (navigates to Sessions) and `Ask Another Doubt`.

---

### Flow C: No Helper Available Recovery
**Path:** `Find Helpers → No Matching Results → Clear Filters / View All Helpers / Return to My Doubt / Ask AI Helper`
1. **Trigger:** Student filters by a combination with no available peers (e.g., search `"Quantum Computing"` or filter by an offline subject).
2. **Guided Empty State (Issue I-04 Fix):**
   - Displays clear diagnostic headline: *"No matching helpers found"*.
   - Explains: *"We couldn't find any available helpers for '[Topic]' in [Subject] right now."*
   - Section: *"What can you do next?"*
3. **Four Immediate Next Actions:**
   - **Clear Filters:** Clears active filters and restores directory.
   - **View All Helpers:** Shows the complete roster of 5 peer explainers.
   - **Return to My Doubt:** Directs back to Ask a Doubt form.
   - **Ask AI Helper:** Directs to the instant AI Helper for immediate study support without waiting for human availability.

---

### Flow D: Student Resolves a Doubt
**Path:** `My Requests → Open Answered Request → Read Explanation → Mark as Resolved → Updated Status`
1. **Access Request:** Student opens an answered question (*"Deletion in BST when node has two children"*).
2. **Review Explanation:** Reads Rohan Mehta's step-by-step intuition, code walkthrough, and ASCII tree diagram.
3. **Ask Clarification:** Types follow-up (*"Does the inorder successor always have at most 1 child?"*) and sends.
4. **Prominent Resolution (Issue I-05 Fix):**
   - Directly below the explanation, a high-visibility **Doubt Resolution Checkpoint Card** prompts: *"Did this explanation resolve your coursework doubt?"*.
   - Primary emerald CTA: `✓ Mark Doubt as Resolved`.
   - Optional input: *"Confirm Understanding & Learning Takeaway"*.
5. **Updated Status:** Confirmation updates doubt status to `Resolved`, archives question, displays recorded takeaway, and awards peer explainer credit to Rohan Mehta.

---

### Flow E: Student Uses AI Helper (New Feature)
**Path:** `Dashboard → AI Helper → Ask Coursework Question → Receive Explanation → Ask Follow-up → Start New Conversation`
1. **Access AI Helper:** Student clicks the **AI Helper (New)** card on Dashboard or sidebar navigation.
2. **Starter Prompt or Custom Query:** Student clicks suggested topic (*"Explain the difference between a stack and a queue with examples."*) or types a custom coursework problem.
3. **Server-Side AI Generation:**
   - Query is routed through the secure server-side API (`POST /api/ai/chat`).
   - Uses verified zero-cost free model (`Baidu ERNIE 5.5 Flash / Recursive Flint / NVIDIA Nemotron 3.5 Lightning`).
   - Displays animated loading indicator while formulating response.
4. **Structured Explanation:** AI delivers a structured response with conceptual analogy, step-by-step breakdown, code snippet, and common mistakes.
5. **Follow-Up Inquiry:** Student asks a follow-up question in the same thread; conversation context is preserved.
6. **New Conversation:** Student clicks **New Chat** to clear state and start a new academic topic.

---

## 3. Operational vs. Simulated Features in Version 2

| Feature in Flow | Operational Status | Implementation Details |
|:---|:---:|:---|
| **Doubt Submission & Validation (Flow A)** | **Fully Operational** | Form validation, dynamic topic chips, character counters, local state storage. |
| **Helper Availability & Slot Chips (Flow B)** | **Fully Operational** | Real-time status indicators, 1-click slot selection, online vs offline styling. |
| **Request Confirmation Screen (Flow B)** | **Fully Operational** | Dedicated multi-step confirmation state with pending badge & next steps guide. |
| **Empty-State Recovery Actions (Flow C)** | **Fully Operational** | Clear Filters, View All Helpers, Return to Doubt, and Ask AI Helper all wired. |
| **Doubt Resolution Checkpoint (Flow D)** | **Fully Operational** | Prominent resolution card below explanation, takeaway capture, status updates. |
| **AI Academic Tutor (Flow E)** | **Fully Operational** | Server-side API integration calling verified free OpenRouter models with fallback. |
| **Video Meeting Link** | **Simulated** | Provides standardized meeting room URLs (`meet.doubtconnect.edu/...`). |
| **Cross-Device Sync** | **Simulated** | State persists in browser `localStorage`; multi-tab sync simulated locally. |
