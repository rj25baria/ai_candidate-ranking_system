# Redrob Intelligent Candidate Discovery & Ranking Submission

## Setup & Execution
This repository contains the solution for the candidate ranking challenge. The solution uses robust semantic heuristics and rules to achieve maximum performance and quality within the compute constraints.

### Prerequisites
- Python 3.10+
- Standard Python libraries only. No external dependencies are required.

### How to Run
To run the candidate ranking and produce the submission CSV:
```bash
python rank.py --candidates ./candidates.jsonl --out ./submission.csv
```

### Architecture
The ranking system is built purely in Python to maximize execution speed, processing 100,000 candidates in under 15 seconds.

It employs a two-stage evaluation:
1. **Trap Filtration**: Automatically discards honeypots (identifiable via impossible skill-duration combinations) and penalizes keyword stuffers (irrelevant titles packed with AI keywords).
2. **Feature & Behavioral Scoring**: Computes a score based on textual match of the candidate's career history against the core job description. It adjusts this score using location matching, experience constraints, and behavioral engagement signals (e.g., recruiter response rate).

### Sandbox Note
This code can be freely copied into any Replit or Google Colab instance, and requires 0 installation steps beyond base Python.
