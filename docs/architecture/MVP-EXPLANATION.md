# DoubtConnect — MVP Explanation & Evaluation Document
## INT335 Design Thinking Project — P23 "Stuck at Question Three" (Stage 4 Prototype)

**Research Direction:**
> *"How might we help students find suitable peer explainers when they get stuck on coursework outside classroom hours?"*

> **Demonstration Notice:**  
> All user profiles, student names, review counts, ratings, and coursework questions in this prototype are demonstration records created solely for the INT335 Stage 4 prototype demonstration. No real personal records, actual student interview contacts, or pre-mature validation conclusions are represented.

---

## 1. Problem Being Addressed

During self-study hours outside the classroom (typically late evenings in student residences or study halls), university students frequently hit conceptual roadblocks while working on challenging coursework problems. 

Faculty, teaching assistants, and formal academic offices are unavailable at these hours. The default existing solutions are informal:
- **WhatsApp groups / Telegram channels:** Unstructured, noisy, and unorganized. Questions quickly get submerged under chit-chat or ignored.
- **Direct 1-on-1 messaging:** Asking peers directly often causes awkwardness, hesitation, fear of being judged, or imposing on friends who might be busy.
- **General Internet forums (StackOverflow, Reddit):** Frequently downvote or penalize conceptual learner questions, and lack alignment with specific course syllabi.

**DoubtConnect** addresses this problem by providing a dedicated, structured peer-to-peer assistance platform that matches stuck students with capable and willing peer explainers based on subject compatibility, topic knowledge, and real-time availability.

---

## 2. Main Users & Personas

### Persona A: The Stuck Student (e.g., Aarav Patel)
- **Year & Program:** 2nd Year B.Tech Computer Science & Engineering.
- **Pain Point:** Stuck on Question 3 of a Data Structures assignment (BST deletion with two children). Needs an intuitive, step-by-step conceptual walkthrough rather than just being handed the final code answer.
- **Goal:** Quickly locate a peer who understands the concept, request assistance without fear of judgment, and receive an explanation that enables them to continue their homework.

### Persona B: The Peer Explainer (e.g., Rohan Mehta)
- **Year & Program:** 3rd Year B.Tech CSE (Senior Peer Mentor).
- **Motivation:** Enjoys explaining concepts because teaching reinforces their own mastery and builds peer recognition.
- **Pain Point:** Avoids informal chat channels because they get inundated with duplicate, vague questions with no boundaries.
- **Goal:** Help peers on their own terms, set their active availability slots, receive structured questions with context ("what have you already tried?"), and avoid burnout.

---

## 3. Core MVP Features Implemented

The Minimum Viable Product (MVP) focuses on the core problem without extraneous complexity:

1. **Structured Doubt Submission:**
   - Captures Coursework Subject, Specific Topic, Detailed Description, What the student already tried, Where they are stuck, Urgency, and optional code/image attachments.
2. **Transparent Demonstration Matching Engine:**
   - Computes compatibility score based on subject expertise, topic coverage, and availability. Displays transparent "Why recommended?" reasons (e.g., *"Expert in Data Structures", "Currently available"*).
3. **Helper Discovery & Verification:**
   - Profiles showing verified subject domains, ratings, peer reviews, session format (online/in-person), and language preferences.
4. **Interactive Peer-Help Booking:**
   - Date picker, available time slots (10:00 AM, 11:00 AM, 2:00 PM, 4:00 PM, 8:00 PM), format selection, and status lifecycle (Pending $\rightarrow$ Accepted $\rightarrow$ Completed).
5. **Step-by-Step Explanation Interface:**
   - Explanations organized into intuition, numbered step walkthroughs, and visual diagrams/ASCII trees. Includes helpful voting and follow-up discussion threads.
6. **Dual-Role Demonstration Switcher:**
   - Seamless 1-click toggle between Student Mode (Aarav) and Helper Mode (Rohan) with local persistence and a one-click Reset Demo Data control.

---

## 4. The Riskiest Assumption (To be Tested)

> **Assumption:** *"Capable university students are willing to volunteer their time to explain coursework concepts outside classroom hours without financial compensation, motivated primarily by mastery consolidation, clear availability boundaries, and peer recognition."*

If this assumption fails (i.e. helpers refuse to participate without cash payments), the product must pivot toward institutional recognition (academic honors, service credits, or university tutor stipends).

---

## 5. What the Prototype Tests

This prototype specifically tests:
- Does the **structured question format** make questions significantly easier and faster for helpers to answer than vague informal messages?
- Does **transparent matching** reduce student hesitation in reaching out to unknown peers?
- Does an **availability toggle and slot reservation system** prevent helpers from feeling overwhelmed?

---

## 6. What is Deliberately Excluded

To keep the prototype focused and testable:
- **Monetary payment / escrow gateways:** Peer help in this model is academic and voluntary, not a freelance commercial service.
- **Full production SSO / LDAP authentication:** Replaced by a frictionless 1-click role switcher so evaluators can test both perspectives without account creation.
- **Real-time WebRTC media servers:** Video call links use demo meeting room URLs.
- **University gradebook / LMS integrations:** Out of scope for outside-class peer assistance.

---

## 7. How Success Will Be Observed During Planned User Testing

During INT335 Stage 4 testing sessions with student participants:
1. **Task Time:** Can students submit a question and reach matched helpers in under 90 seconds?
2. **Explainer Friction:** Do explainers rate the structured context ("What already tried") as helpful compared to WhatsApp/Discord messages?
3. **Session Request Clarity:** Do explainers accept session requests when time slots and formats are explicit?
4. **Qualitative Feedback:** Student willingness to reuse the platform for subsequent homework assignments.
