# P23 Version 2 Retest Plan
## INT335 Design Thinking Project — P23 "Stuck at Question Three"
### Protocol for Empirical User Retesting of Version 2 Improvements

> [!IMPORTANT]
> **Research Integrity Notice:**  
> In strict compliance with INT335 Design Thinking course requirements, this plan provides the structured protocol, test tasks, and blank observation sheets for retesting Version 2 with at least two additional student participants (e.g., S-08 and S-09).  
> In accordance with academic honesty guidelines:
> - No participant records, timestamps, quotes, or test results are simulated or fabricated.
> - The observation tables below are intentionally left blank to record genuine observations during actual user sessions.

---

## 1. Objectives of Version 2 Retesting

The purpose of this retesting phase is to empirically verify whether the five improvements made in Version 2 successfully resolved the usability friction points and workflow disconnects documented in `P23_Prototype_Documentation(5).docx`:

1. **Verify I-03 Fix:** Evaluate whether separating Coursework Subject from Specific Topic and Question Roadblock clarifies the topic field and reduces submission hesitation.
2. **Verify I-01 Fix:** Evaluate whether high-contrast availability status badges and 1-click slot chips make helper availability immediately noticeable and comparable.
3. **Verify I-02 Fix:** Evaluate whether the dedicated post-submission confirmation screen, request summary, pending status badge, and next-steps guidance provide clear reassurance.
4. **Verify I-04 Fix:** Evaluate whether the new guided empty state provides clear, actionable next steps when no helpers match the selected filters.
5. **Verify I-05 Fix:** Evaluate whether positioning the resolution card directly below the peer explanation ensures students notice and utilize the "Mark as Resolved" action.

---

## 2. Participant Recruitment Criteria

- **Target Sample:** At least 2 additional university students who were not part of the initial Version 1 testing rounds (Participants S-08 and S-09).
- **Profile:** Undergraduate students currently enrolled in coursework requiring problem-solving outside lecture hours (e.g., Data Structures, DBMS, Operating Systems).
- **Roles Tested:**
  - **Participant S-08:** Student Role (Seeking help when stuck on coursework outside class hours).
  - **Participant S-09:** Dual Role / Student Seeker & Explainer Observer.

---

## 3. Five Core Usability Retest Tasks

Each participant will execute the following five standardized tasks without leading guidance from the facilitator:

### Task 1: Coursework Doubt Submission & Topic Identification (Testing Issue I-03)
- **Scenario:** *"You are working on coursework at 9:30 PM and get stuck on Binary Search Tree deletion. Submit a new doubt describing where you are stuck, making sure to select the correct subject and topic."*
- **Expected Behavior:** Participant navigates to Ask a Doubt, readily distinguishes the **Coursework Subject** dropdown from the **Specific Topic / Concept** input, utilizes the suggested topic chip (*Binary Search Tree*), and submits the question without hesitation.
- **Verification Target:** No confusion between syllabus subject and specific conceptual unit.

### Task 2: Helper Discovery & Availability Comparison (Testing Issue I-01)
- **Scenario:** *"Find a peer helper who is available to help you tonight with your Data Structures question, and compare their availability with other helpers."*
- **Expected Behavior:** Participant navigates to Find Helpers, easily observes the high-contrast availability status badges (`Available Now` vs `Available Tomorrow` vs `Offline`), compares available times, and notes the 1-click time slot chips without opening each profile.
- **Verification Target:** Immediate perception of who is online now vs offline.

### Task 3: Help Request Submission & Confirmation Verification (Testing Issue I-02)
- **Scenario:** *"Request a 1-on-1 session with available explainer Rohan Mehta for 8:00 PM today, submit the request, and check whether your request went through."*
- **Expected Behavior:** Participant clicks the 8:00 PM slot chip or "Request Help", reviews the booking modal, clicks "Submit Help Request", immediately observes the new confirmation screen (summary, `Pending Explainer Confirmation` badge, next-steps guide), and clicks *"Track Request in Sessions"*.
- **Verification Target:** Participant feels confident the request was delivered and understands what happens next.

### Task 4: Filter Search with No Matches & Recovery (Testing Issue I-04)
- **Scenario:** *"Search for helpers under a filter combination that has no available students (e.g., DBMS with format In-Person or search 'Quantum Computing'). Observe the result and decide what to do next."*
- **Expected Behavior:** Participant encounters the empty-state card, reads the supportive diagnostic explanation, and uses one of the three action buttons (*"Reset All Filters"*, *"Show Available Online Helpers"*, or *"Post to Doubt Board"*) to resume their task without getting stuck.
- **Verification Target:** Zero participant drop-off or confusion during zero-result states.

### Task 5: Explanation Review & Doubt Resolution (Testing Issue I-05)
- **Scenario:** *"Open your submitted question on Binary Search Tree deletion, read through Rohan Mehta's explanation, and mark your doubt as resolved if you understand the concept."*
- **Expected Behavior:** Participant opens the Doubt Detail view, scrolls through the step-by-step intuition and ASCII diagram, notices the prominent **Resolution Checkpoint Card** placed directly below the answer, clicks `✓ Mark Doubt as Resolved`, optionally records a key takeaway, and confirms.
- **Verification Target:** 100% visibility of the resolution action without searching the header.

---

## 4. Retest Observation Protocols for Facilitators

1. **Think-Aloud Protocol:** Encourage the participant to verbalize their thoughts, expectations, and any moments of uncertainty as they navigate.
2. **Neutral Prompting:** Do not give hints, guide mouse clicks, or explain features. If the participant asks *"Did it submit?"*, respond neutrally with: *"What does the screen tell you?"*.
3. **Objective Time Tracking:** Measure time elapsed for each task using a stopwatch.
4. **Error & Hesitation Logging:** Record any pause exceeding 5 seconds, misclicks, back-tracking, or expressions of confusion.

---

## 5. Blank Retest Observation Templates (Ready for Genuine User Testing)

### Participant Session S-08 Log Sheet

| Parameter | Record |
|---|---|
| **Participant Code:** | `S-08` |
| **Date & Time:** | `[To be recorded upon testing]` |
| **Environment / Device:** | `[Browser / OS / Screen resolution to be recorded]` |
| **Academic Major / Year:** | `[To be recorded]` |

#### Task Execution Records for S-08

```text
================================================================================
TASK 1: Submit a coursework doubt and identify the topic field (Issue I-03)
================================================================================
Expected Behaviour:   Distinguishes Subject dropdown from Specific Topic input; submits doubt.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 2: Find a suitable helper and compare availability (Issue I-01)
================================================================================
Expected Behaviour:   Quickly compares online vs offline status; notices slot chips directly on cards.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 3: Submit a help request and identify the confirmation (Issue I-02)
================================================================================
Expected Behaviour:   Submits request; identifies confirmation modal, pending status & next steps.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 4: Search for a topic with no matching helper and identify next step (Issue I-04)
================================================================================
Expected Behaviour:   Encounters empty state; uses Reset Filters or Post to Doubt Board recovery.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 5: Open an explanation and locate the resolution action (Issue I-05)
================================================================================
Expected Behaviour:   Reads explanation; spots resolution card directly below response; marks resolved.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 6: Ask coursework question to AI Helper and evaluate instant response
================================================================================
Expected Behaviour:   Opens AI Helper; asks coursework question; receives structured walkthrough.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]
```

---

### Participant Session S-09 Log Sheet

| Parameter | Record |
|---|---|
| **Participant Code:** | `S-09` |
| **Date & Time:** | `[To be recorded upon testing]` |
| **Environment / Device:** | `[Browser / OS / Screen resolution to be recorded]` |
| **Academic Major / Year:** | `[To be recorded]` |

#### Task Execution Records for S-09

```text
================================================================================
TASK 1: Submit a coursework doubt and identify the topic field (Issue I-03)
================================================================================
Expected Behaviour:   Distinguishes Subject dropdown from Specific Topic input; submits doubt.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 2: Find a suitable helper and compare availability (Issue I-01)
================================================================================
Expected Behaviour:   Quickly compares online vs offline status; notices slot chips directly on cards.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 3: Submit a help request and identify the confirmation (Issue I-02)
================================================================================
Expected Behaviour:   Submits request; identifies confirmation modal, pending status & next steps.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 4: Search for a topic with no matching helper and identify next step (Issue I-04)
================================================================================
Expected Behaviour:   Encounters empty state; uses Reset Filters or Post to Doubt Board recovery.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 5: Open an explanation and locate the resolution action (Issue I-05)
================================================================================
Expected Behaviour:   Reads explanation; spots resolution card directly below response; marks resolved.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]

================================================================================
TASK 6: Ask coursework question to AI Helper and evaluate instant response
================================================================================
Expected Behaviour:   Opens AI Helper; asks coursework question; receives structured walkthrough.
Actual Behaviour:     [Blank - to be observed]
Time Taken:           [Blank - to be recorded (mm:ss)]
Assistance Required:  [None / Neutral Prompt / Substantial Guidance]
What Liked:           [Blank - participant comments]
What Criticised:      [Blank - participant comments]
Questions Asked:      [Blank - participant questions]
New Ideas:            [Blank - participant suggestions]
Issue Identified:     [None / Specific friction point]
Result:               [Pass / Incomplete / Fail]
```
