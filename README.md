# 🚀 Redrob Intelligent Candidate Discovery & Ranking

> An AI-powered candidate ranking system that discovers the best-fit talent beyond simple keyword matching.

![AI Candidate Ranking Dashboard](dashboard.png)

---

## 🎯 Problem Statement

Traditional Applicant Tracking Systems (ATS) often rely on keyword matching, causing qualified candidates to be overlooked while rewarding keyword stuffing.

Our solution evaluates candidates the way an experienced recruiter would:

* Understands career relevance
* Detects manipulated profiles
* Considers behavioral signals
* Prioritizes genuine role fit

---

## 🖥️ Dashboard Preview

The system generates an interactive shortlist of the highest-ranked candidates from a dataset of 100,000+ profiles.

### Features Shown

✅ Candidate Ranking

✅ AI Match Score

✅ Match Explanation

✅ Semantic Candidate Evaluation

✅ Recruiter-Friendly Interface

---

## ⚡ Key Features

### 🛡️ Intelligent Trap Detection

* Honeypot candidate identification
* Impossible skill-duration detection
* Keyword stuffing prevention
* Data quality validation

### 🧠 Semantic Candidate Ranking

* Career history analysis
* Role relevance scoring
* Experience evaluation
* AI-focused skill matching

### 📊 Behavioral Intelligence

* Recruiter engagement signals
* Response-rate consideration
* Candidate interaction analysis

### 🌍 Context-Aware Matching

* Location compatibility
* Experience constraints
* Multi-factor candidate assessment

---

## 🏗️ Architecture

### Stage 1: Candidate Filtering

```text
Candidate Data
      │
      ▼
Trap Detection
      │
      ├── Honeypot Detection
      ├── Skill Validation
      ├── Keyword Stuffing Detection
      └── Data Quality Checks
```

### Stage 2: Intelligent Ranking

```text
Filtered Candidates
         │
         ▼
Feature & Behavioral Scoring
         │
         ├── Semantic Matching
         ├── Experience Score
         ├── Location Match
         ├── Engagement Signals
         └── Final Rank Score
```

---

## 🚀 Performance

| Metric               | Result       |
| -------------------- | ------------ |
| Candidates Processed | 100,000+     |
| Execution Time       | < 15 Seconds |
| Dependencies         | 0            |
| Language             | Python       |
| Scalability          | High         |

---

## 💡 Why This Solution?

Most ranking systems ask:

> "Does this resume contain the right keywords?"

Our system asks:

> "Would an experienced recruiter shortlist this candidate?"

This creates rankings that are:

* More accurate
* More explainable
* More resistant to manipulation
* More aligned with real-world hiring

---

## 🛠️ Setup & Execution

### Prerequisites

* Python 3.10+
* No external libraries required

### Run

```bash
python rank.py --candidates ./candidates.jsonl --out ./submission.csv
```

---

## 📂 Project Structure

```text
├── rank.py
├── candidates.jsonl
├── submission.csv
├── dashboard.html
├── dashboard.png
└── README.md
```

---

## 🏆 What Makes This Different?

✅ Human-centric ranking

✅ Anti-manipulation scoring

✅ Explainable AI reasoning

✅ Recruiter-first design

✅ Ultra-fast execution

✅ Zero external dependencies

---

## 📈 Sample Output

| Rank | Candidate ID | AI Score |
| ---- | ------------ | -------- |
| 1    | CAND_0077337 | 134.64   |
| 2    | CAND_0079387 | 124.08   |
| 3    | CAND_0044883 | 114.84   |

The dashboard also provides AI-generated reasoning explaining why each candidate was ranked highly.

---

## 🌟 Built for Redrob Hackathon

Designed to demonstrate how intelligent candidate discovery can move beyond keyword matching and toward recruiter-style decision making at scale.

**Built with Python • Optimized for Speed • Designed for Impact**
