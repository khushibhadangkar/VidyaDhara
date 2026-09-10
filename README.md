# VidyaDhara (विद्याधारा)
### AI-Powered Competency Intelligence & Continuous Learning Platform for Official Statistics (MoSPI / Mission Karmayogi)

---

## 🏛️ System Architecture Overview

VidyaDhara connects cadre assessments, statistical competency tracking, diagnostic mistake analysis, and iGOT course recommendations into a single continuous learning-to-performance lifecycle.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Next.js Frontend (Port 3000)                    │
│   • Assessment Hub (Proctored Tests & Instant Pedagogical Review)       │
│   • Competency Constellation & Evidence Passport                        │
│   • Ask VidyaDhara AI Assistant (Dual-Row Q&A Guide & Knowledge Base)  │
│   • PDF Microdata Lab (Upload manuals & extract targeted MCQs)          │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │ HTTP (REST)
                                     ▼
┌────────────────────────────────────────────────────────────────────────┐
│                      FastAPI Backend (Port 8000)                       │
│   • User Profile & Competency Aggregation                              │
│   • Assessment Sessions & Scoring Engine                               │
│   • iGOT Course Recommender & Longitudinal Growth Tracking             │
│   • Microdata Evidence Logging                                         │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │ HTTP (Internal Microservice)
                                     ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     VidyaDhara AI Engine (Port 8001)                   │
│   • Google Gemini API Integration (`gemini-3.6-flash`)                 │
│   • Grounded RAG Question Generator (Pedagogy, Citations & Python Code)│
│   • Mistake DNA Diagnostic Agent & Misconception Profiler             │
│   • Real-World Branching Missions & Rubric Evaluator                   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🔑 Where to Place the Gemini API Key

Configure your Gemini API key inside the **`ai_engine/.env`** file:

### File Location:
`c:\SIH 26\VidyaDhara\ai_engine\.env`

### Required Content:
```ini
# Google Gemini API Configuration
AI_PROVIDER=gemini
GEMINI_API_KEY=your_actual_gemini_api_key_here
GEMINI_MODEL=gemini-3.6-flash
MODEL_GENERATION=gemini-3.6-flash
MODEL_EVALUATION=gemini-3.6-flash
PORT=8001
HOST=127.0.0.1
```
*(You can also place it in the project root `.env` as a fallback: `GEMINI_API_KEY=...`)*

---

## 🚀 How to Run the Project (3 Terminals)

Open **3 separate terminals** in the project root (`c:\SIH 26\VidyaDhara`):

### 🟢 Terminal 1: AI Engine (Microservice)
Runs the Google Gemini RAG assessment generator and Mistake DNA analyzer on port **8001**.
```bash
cd "ai_engine"
uvicorn main:app --reload --port 8001
```
*Health Check:* `http://127.0.0.1:8001/health`

---

### 🔵 Terminal 2: FastAPI Backend
Handles scoring, assessment sessions, evidence records, and data persistence on port **8000**.
```bash
cd "backend"
uvicorn app.main:app --reload --port 8000
```
*Swagger API Docs:* `http://127.0.0.1:8000/docs`

---

### 🟠 Terminal 3: Next.js Frontend
Runs the responsive, interactive UI on port **3000**.
```bash
cd "frontend"
npm run dev
```
*Application UI:* `http://localhost:3000`

---

## 📋 Key Platform Capabilities

1. **Proctored Cadre Assessments & Review**:
   - 5 core tests covering official statistical domains: *Stratified & Multi-Stage Sampling*, *Consumer Price Index Compilation*, *Python Survey Microdata Processing*, *UN-NQAF Statistical Quality Assurance*, and *Index of Industrial Production Compilation*.
   - Instant post-test review with **"Where You Went Wrong" root cause diagnostics**, **Pedagogical rationales**, official cadre citations, and **executable Python verification scripts** with one-click copy.

2. **Ask VidyaDhara Interactive Assistant**:
   - At-a-glance 10-question FAQ grid (5 top, 5 bottom) with a **Shuffle** feature.
   - Click-to-ask functionality pulling verified answers directly from the official knowledge base.

3. **Evidence-Based Competency Passport**:
   - Longitudinal progress tracking (Before → Training → After).
   - Direct integration with verified iGOT Karmayogi course modules.
