# PSPO I Exam Simulation

A full-featured, 80-question exam simulation for the **Professional Scrum Product Owner (PSPO I)** certification, based on the **Scrum Guide 2020**.

## Overview

This interactive web application provides an authentic exam experience with:
- **80 comprehensive questions** covering all PSPO I domains
- **60-minute time limit** with real-time countdown timer
- **Multiple-choice and multi-select questions** with clear answer indicators
- **85% pass score requirement** (68 out of 80 questions)
- **Detailed explanations** for each question referencing the Scrum Guide
- **Randomized questions and options** for varied practice attempts
- **Question flagging system** for quick review of uncertain answers
- **Progress tracking** throughout the exam

## Features

✅ **Authentic Exam Format**
- Exact replication of PSPO I exam structure
- Proper scoring rubric (85% pass threshold)
- Closed-book format (no external resources allowed)

✅ **Interactive Interface**
- Clean, modern design with responsive layout
- Real-time timer with visual alerts
- Question navigator for quick navigation
- Answer review and analysis dashboard

✅ **Learning Tools**
- Question flagging for review
- Detailed explanations after exam completion
- Source references to Scrum Guide 2020
- Performance analytics and score breakdown

## Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or dependencies required

### Running the Exam

1. **Open the application:**
   - Open `index.html` in your web browser
   - Or serve it via a local web server (e.g., `python -m http.server`)

2. **Start the exam:**
   - Click the "Start Exam" button on the start screen
   - Review the exam rules and format
   - You'll have 60 minutes to answer 80 questions

3. **During the exam:**
   - Select your answers (single or multiple as indicated)
   - Use the question navigator on the left to jump between questions
   - Click the flag icon to mark questions for review
   - The timer displays remaining time in the top-right

4. **Submit and review:**
   - Click "Submit Exam" when complete or when time expires
   - View your score, passed/failed status, and detailed explanations
   - Review flagged questions and incorrect answers

## File Structure

```
exam_simulation/
├── index.html       # Main exam interface and structure
├── app.js           # Core exam logic, timer, scoring, navigation
├── questions.js     # 80 PSPO I exam questions with explanations
├── index.css        # Styling and responsive design
└── README.md        # This file
```

## Question Coverage

Questions are organized across multiple domains:

- **Domain 1:** Scrum Framework fundamentals
- **Domain 2:** Product Owner responsibilities and accountability
- **Domain 3:** Product backlog management and prioritization
- **Domain 4:** Value delivery and stakeholder management
- Additional coverage of Scrum events, ceremonies, and roles

## Exam Rules

- ⚠️ **Closed-book exam** — no external references allowed
- ✓ **Multiple-choice** and **multi-select** questions
- ✓ Multi-select questions clearly indicate how many answers to choose
- ✓ Must score **68/80 (85%)** or higher to pass
- ⏱️ **60 minutes** to complete all questions
- 📝 Questions and answer options are randomized on each attempt

## How to Use

### Taking the Exam
1. Answer all 80 questions within the 60-minute time limit
2. Multi-select questions require selecting all correct answers
3. Flag uncertain answers for later review
4. Submit when complete or when time expires

### Reviewing Results
- **Score Summary:** Overall percentage, pass/fail status
- **Question Review:** See your answers vs. correct answers
- **Explanations:** Learn why each answer is correct
- **Flagged Questions:** Quick access to questions you marked for review

## Technical Details

### Technologies Used
- **HTML5** — Semantic markup and structure
- **CSS3** — Modern styling with flexbox and grid
- **Vanilla JavaScript** — No external dependencies
- **Google Fonts (Inter)** — Professional typography

### Key Features
- **Randomization:** Questions and options shuffle on each exam attempt
- **State Management:** Tracks user answers, flags, and time
- **Responsive Design:** Works on desktop, tablet, and mobile browsers
- **Local Storage:** (Optional) Can save progress between sessions

## Tips for Success

📚 **Before Taking the Exam:**
- Review the Scrum Guide 2020
- Study official Scrum.org resources
- Take multiple practice attempts to familiarize yourself with the format

🎯 **During the Exam:**
- Read questions carefully — Scrum Guide definitions are precise
- Mark challenging questions for review
- Don't spend too much time on a single question
- Manage your time: ~45 seconds per question

✓ **After the Exam:**
- Review all explanations, especially for incorrect answers
- Note areas where you need more study
- Retake the exam to test your progress

## Passing Score

- **Required Score:** 68 out of 80 questions (85%)
- **Time Allowed:** 60 minutes
- **Question Types:** Single-select and multi-select

## Sources

All questions and explanations are based on:
- **Scrum Guide 2020** (Official)
- **Professional Scrum Product Owner (PSPO I)** exam specifications
- **Scrum.org** official training materials

## Disclaimer

This is a practice/study tool. Official PSPO I certification exam results may vary. For the official exam, visit [scrum.org](https://www.scrum.org/open-assessments/professional-scrum-product-owner-pspo-i-certification).

## License

This exam simulation is created for educational and study purposes.

---

**Good luck with your PSPO I certification! 🚀**
