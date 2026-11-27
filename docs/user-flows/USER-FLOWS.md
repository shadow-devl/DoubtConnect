# DoubtConnect — User Flow & Journey Maps
## INT335 Design Thinking Project P23

---

## 1. High-Level System User Flow

```mermaid
flowchart TD
    Start([Student is stuck on Question 3 outside class]) --> Dashboard[Student Dashboard]

    Dashboard --> Choice{Choose Action}
    
    %% Path A: Ask a Doubt
    Choice -->|Path A: Ask Doubt| Ask[Ask a Doubt Form]
    Ask --> FormFill[Enter Subject, Topic, Tried Steps, Stuck Point]
    FormFill --> SubmitDoubt[Submit Doubt]
    SubmitDoubt --> MatchScreen[Matching Suggestions Screen]
    MatchScreen --> SelectHelper[Review Why Recommended & Request Help]
    SelectHelper --> BookingSlot[Select Date & Available Time Slot]
    BookingSlot --> SentRequest[Booking Request Sent to Helper]

    %% Path B: Find Helpers
    Choice -->|Path B: Find Helper| BrowseHelpers[Find Helpers Page]
    BrowseHelpers --> FilterHelpers[Filter by Subject, Availability & Format]
    FilterHelpers --> ViewProfile[Open Helper Profile Modal]
    ViewProfile --> DirectBook[Book a Help Session]
    DirectBook --> SentRequest

    %% Path C: Doubt Board
    Choice -->|Path C: Browse Board| DoubtBoard[Community Doubt Board]
    DoubtBoard --> ReadAnswers[Read Existing Explanations]
    ReadAnswers --> ResolvedCheck{Understood?}
    ResolvedCheck -->|Yes| End([Concept Resolved])
    ResolvedCheck -->|No| Ask

    %% Helper Perspective
    SentRequest --> HelperDash[Helper Dashboard Notification]
    HelperDash --> ReviewReq[Review Incoming Request]
    ReviewReq --> HelperAction{Helper Action}
    HelperAction -->|Accept Session| ConfirmSession[Session Confirmed in Calendar]
    HelperAction -->|Write Explanation| ExplainerModal[Submit Step-by-Step Explanation]
    
    ExplainerModal --> StudentNotified[Student Receives Explanation Notification]
    StudentNotified --> DoubtDetail[Doubt Detail & Responses View]
    DoubtDetail --> VoteHelpful[Vote Helpful & Ask Follow-up]
    VoteHelpful --> MarkResolved[Mark Doubt as Resolved]
    MarkResolved --> End
```

---

## 2. Six End-to-End Core Workflows (Demonstration Guide)

### Workflow A: Student Asks a Doubt
1. From **Dashboard**, click the gradient **Ask a Doubt** card.
2. Fill in the title (*"Deletion in BST when node has two children"*), select subject (*Data Structures*), topic (*Binary Search Tree*), what was tried, and where stuck.
3. Click **Submit Doubt & Match Helpers**.
4. The doubt is created, added to **My Doubts**, and redirects immediately to matching recommendations.

### Workflow B: Student Finds a Helper
1. Navigate to **Find Helpers** from sidebar or bottom bar.
2. Search by subject (*"Data Structures"*) or filter by *Available Now*.
3. Click **View Profile** on *Rohan Mehta* to inspect verified credentials, rating (4.8), badges, and preferences.
4. Click **Book Help Session** directly from the profile modal.

### Workflow C: Transparent Matching System
1. After submitting a question (or viewing a question's recommendations), inspect the matching cards.
2. Observe transparent score (*98% compatibility*) and reasons:
   - *Expertise in Data Structures*
   - *Specialist in Binary Search Tree concepts*
   - *Currently online and accepting questions*
3. Click **Request Help** to select a convenient 30-minute slot.

### Workflow D: Helper Answers a Question
1. Toggle to **Helper Mode** using the switch at bottom-left or top header.
2. On **Helper Dashboard**, locate the incoming request under *Incoming Help Requests*.
3. Click **Review** to open the peer explainer interface.
4. Provide an intuitive explanation with numbered steps and click **Submit Explanation**.
5. Switch back to **Student Mode** — notification appears and response is visible!

### Workflow E: Booking & Confirming a Help Session
1. In Student view, book a slot (*Nov 21, 8:00 PM*) with *Rohan Mehta*.
2. Switch to **Helper Mode** $\rightarrow$ navigate to **Sessions** or **Helper Dashboard**.
3. Under *Pending Requests*, click **Accept Booking**.
4. Both participants now see the session as **Accepted** with the direct video room link.

### Workflow F: Clarification & Doubt Resolution
1. Open **My Doubts** $\rightarrow$ click on the question.
2. Read the structured walkthrough and ASCII tree diagram.
3. Vote **Helpful (3)** to give feedback.
4. Type a follow-up clarification question in the thread.
5. Click **Mark as Resolved** — status updates to green and feedback toast confirms resolution!
