# VidyaDhara Database Layer

## 1. Purpose

This directory is the **structured JSON data layer** for the VidyaDhara SIH project (Ministry of Statistics & Programme Implementation — MoSPI competency platform).

- Replaces in-memory mock data during the hackathon prototype phase.
- Preserves **relational integrity** so the backend team can replace this layer with PostgreSQL without redesigning the data model.
- Is completely **separate from `frontend/`** — the frontend must not import from this directory directly.
- Intended to be loaded by a **FastAPI backend** (not yet implemented).

---

## 2. File Reference

| File | Description | Records |
|------|-------------|---------|
| `competencies.json` | Master competency domains matching frontend COMPETENCY_AXES | 7 |
| `sub_skills.json` | Sub-skills, each referencing a parent competency | 21 |
| `users.json` | Demo government officer profiles | 3 |
| `assessments.json` | Assessment definitions (recommended + available) | 6 |
| `questions.json` | MCQ bank with answers, citations, and competency mapping | 17 |
| `assessment_results.json` | Completed assessment records with scores and proctoring info | 6 |
| `competency_gaps.json` | Per-user competency gap records with priority and recommendations | 10 |
| `recommendations.json` | User → gap → course recommendation links | 9 |
| `learning_history.json` | Course enrollment and completion tracking | 6 |
| `courses.json` | Course catalog (iGOT + external) | 30 |

---

## 3. Relationships Between Files

```
User
├── competency_scores      →  competencies.json (by comp-* id)
├── sub_skill_scores       →  sub_skills.json (by ss-* id)
├── competency_gap_ids     →  competency_gaps.json
├── assessment_history_ids →  assessment_results.json
├── completed_course_ids   →  courses.json
├── enrolled_course_ids    →  courses.json
├── recommended_course_ids →  courses.json
└── learning_history_ids   →  learning_history.json

CompetencyGap
├── user_id        →  users.json
├── competency_id  →  competencies.json
└── sub_skill_id   →  sub_skills.json

Recommendation
├── user_id        →  users.json
├── course_id      →  courses.json
├── competency_id  →  competencies.json
├── sub_skill_id   →  sub_skills.json
└── gap_id         →  competency_gaps.json

AssessmentResult
├── user_id        →  users.json
├── assessment_id  →  assessments.json
└── (skill_performance → sub_skills by name)

Assessment
├── competencies   →  competencies.json (array of comp-* ids)
└── question_ids   →  questions.json

Question
├── assessment_id  →  assessments.json
├── competency_id  →  competencies.json
└── sub_skill_id   →  sub_skills.json

LearningHistory
├── user_id              →  users.json
├── course_id            →  courses.json
└── assessment_result_id →  assessment_results.json (nullable)

Course
└── competencies  →  competencies.json (array of comp-* ids)
    sub_skills    →  sub_skills.json (array of ss-* ids)
```

---

## 4. Field Definitions

### competencies.json
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Primary key, e.g. `comp-methods` |
| `key` | string | Short key matching frontend `CompetencyAxis.key` |
| `name` | string | Full competency name |
| `label` | string | Display label (matches frontend exactly) |
| `category` | string | Domain category |
| `description` | string | Description shown in ConstellationScreen |
| `sss_benchmark` | int | SSS cadre benchmark % |
| `iss_target` | int | ISS promotion target % |
| `sub_skill_ids` | string[] | Foreign keys to sub_skills.json |
| `translations` | object | `{en, hi, mr}` translations |

### sub_skills.json
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Primary key, e.g. `ss-001` |
| `competency_id` | string | FK → competencies.json |
| `name` | string | Sub-skill name (matches frontend subskills[].name) |
| `description` | string | Detailed description |
| `translations` | object | `{en, hi, mr}` translations |

### users.json
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Primary key, e.g. `user-001` |
| `employee_id` | string | Government employee ID |
| `karmayogi_id` | string | iGOT Karmayogi platform ID |
| `name` | string | Display name |
| `designation` / `title` | string | Job title |
| `cadre` | string | Service cadre (SSS/ISS) |
| `division` | string | Office division |
| `ministry` | string | Parent ministry |
| `batch` | string | Recruitment batch year |
| `station` | string | Posting location |
| `overall_proficiency` | int | Overall proficiency % |
| `competency_scores` | object | `{comp_id: score}` map |
| `sub_skill_scores` | object | `{ss_id: score}` map |
| `competency_gap_ids` | string[] | FK → competency_gaps.json |
| `assessment_history_ids` | string[] | FK → assessment_results.json |
| `completed_course_ids` | string[] | FK → courses.json |
| `learning_history_ids` | string[] | FK → learning_history.json |

### assessments.json
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Primary key matching frontend `AssessmentItem.id` |
| `title` | string | Assessment title |
| `reason` | string\|null | Why recommended (nullable) |
| `domain` | string | Competency domain |
| `duration_minutes` | int | Assessment duration |
| `questions_count` | int | Number of questions |
| `passing_score` | int | Minimum passing % |
| `skills` | string[] | Skill areas tested |
| `question_ids` | string[] | FK → questions.json |

### questions.json
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Primary key, e.g. `q-001` |
| `assessment_id` | string | FK → assessments.json |
| `domain` | string | Domain label |
| `skill` | string | Sub-skill being tested |
| `context` | string | Scenario / background |
| `question` | string | Question text |
| `options` | string[] | 4 answer options |
| `correct_answer` | int | Correct option index (0-based) |
| `correct_index` | int | Alias for correct_answer (frontend compatibility) |
| `explanation` | string | Explanation of correct answer |
| `official_citation` | string | MoSPI/UN citation |
| `competency_impact` | string | Competency score impact text |
| `competency_id` | string | FK → competencies.json |
| `sub_skill_id` | string | FK → sub_skills.json |
| `difficulty` | string | Beginner / Intermediate / Advanced |
| `cognitive_level` | string | Bloom's taxonomy level |

### assessment_results.json
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Primary key |
| `user_id` | string | FK → users.json |
| `assessment_id` | string | FK → assessments.json |
| `score` | int | Final score % |
| `previous_score` | int\|null | Prior attempt score |
| `passed` | boolean | Whether passing threshold met |
| `status` | string | `Verified` or `Proctored` |
| `skill_performance` | array | `{skill, score}` objects |
| `answers` | object | `{question_id: option_index}` |
| `areas_needing_improvement` | string[] | Identified gap areas |
| `recommended_courses` | array | Course suggestions |
| `verification_hash` | string | Cryptographic proof of integrity |
| `certificate_id` | string\|null | Issued certificate ID |

### courses.json
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Primary key matching frontend `CourseItem.id` |
| `igot_course_id` | string\|null | iGOT platform ID (null for external) |
| `title` | string | Course title |
| `summary` | string | Short description |
| `provider` | string | Course provider |
| `source` | string | `igot_karmayogi` or `external` |
| `official_url` | string | Course URL |
| `language` | string[] | Available languages |
| `duration` | string | Human-readable duration |
| `level` | string | Beginner / Intermediate / Advanced |
| `competencies` | string[] | FK → competencies.json |
| `sub_skills` | string[] | FK → sub_skills.json |
| `learning_outcomes` | string[] | Learning outcomes |
| `category` | string | Competency category |
| `karma_points` | int\|null | iGOT karma points (null for external) |
| `rating` | float | Course rating |
| `image_url` | string | Thumbnail path |
| `accreditation` | string | Accrediting body |
| `mapped_competency_level` | string | FRAC level |
| `tags` | string[] | Search tags |

---

## 5. How the Backend Should Load This Data

### FastAPI Example (future)

```python
import json
from pathlib import Path

DB_DIR = Path(__file__).parent.parent / "database"

def load_json(filename: str) -> dict | list:
    with open(DB_DIR / filename, "r", encoding="utf-8") as f:
        return json.load(f)

# Load all tables
courses_data = load_json("courses.json")["courses"]
users_data = load_json("users.json")["users"]
competencies_data = load_json("competencies.json")["competencies"]
sub_skills_data = load_json("sub_skills.json")["sub_skills"]
assessments_data = load_json("assessments.json")["assessments"]
questions_data = load_json("questions.json")["questions"]
results_data = load_json("assessment_results.json")["assessment_results"]
gaps_data = load_json("competency_gaps.json")["competency_gaps"]
recommendations_data = load_json("recommendations.json")["recommendations"]
learning_history_data = load_json("learning_history.json")["learning_history"]

# Build lookup dictionaries for O(1) access
courses_by_id = {c["id"]: c for c in courses_data}
users_by_id = {u["id"]: u for u in users_data}
questions_by_assessment = {}
for q in questions_data:
    questions_by_assessment.setdefault(q["assessment_id"], []).append(q)
```

### Key Loading Patterns
- All JSON files have a top-level key matching the filename (e.g., `courses.json` → `{"courses": [...]}`)
- Use Python dictionaries keyed by `id` for O(1) lookups
- Join via foreign key IDs — do not duplicate data across files
- Filter `competency_gaps` by `user_id` to get gaps for a specific officer

---

## 6. How to Replace JSON with PostgreSQL

When the hackathon prototype is ready for production, each JSON file maps to a PostgreSQL table:

| JSON File | PostgreSQL Table |
|-----------|-----------------|
| `users.json` | `users` |
| `competencies.json` | `competencies` |
| `sub_skills.json` | `sub_skills` |
| `assessments.json` | `assessments` |
| `questions.json` | `questions` |
| `assessment_results.json` | `assessment_results` |
| `competency_gaps.json` | `competency_gaps` |
| `recommendations.json` | `recommendations` |
| `learning_history.json` | `learning_history` |
| `courses.json` | `courses` |

**Array fields** in JSON become junction tables in PostgreSQL:
- `users.competency_gap_ids` → `user_competency_gaps(user_id, gap_id)` junction
- `users.completed_course_ids` → tracked via `learning_history.status = 'completed'`
- `assessments.question_ids` → `assessment_questions(assessment_id, question_id)` junction
- `courses.competencies` → `course_competencies(course_id, competency_id)` junction
- `courses.sub_skills` → `course_sub_skills(course_id, sub_skill_id)` junction

**JSON object fields** (e.g., `users.competency_scores`) → separate `user_competency_scores(user_id, competency_id, score)` table.

### Migration Steps
1. Create PostgreSQL tables with the same field names (use snake_case, which is already used in JSON)
2. Run a one-time migration script: load JSON → insert rows → create FK constraints
3. Update FastAPI route handlers to use SQLAlchemy/asyncpg instead of `load_json()`
4. No frontend changes required (API contract stays the same)

---

## 7. Course Data Status

> **IMPORTANT: The target is 100 courses. This file currently contains 30.**

### Current Status
- **26 iGOT Karmayogi courses**: Illustrative course entries based on MoSPI/NSSTA domain knowledge. iGOT course IDs (where present) are from the frontend `mockData.ts` or are illustrative. **The backend must verify all iGOT course IDs against the live iGOT Karmayogi API before presenting them to users.**
- **4 External courses**: From verified providers (Google/Coursera, University of Michigan/Coursera, UC Davis/Coursera). URLs are accurate as of September 2025 but should be checked periodically.

### Remaining Courses Needed (70 more)
The following topic areas should be covered in the remaining 70 courses:

**iGOT Karmayogi (~60 additional)**:
- Economic Census methodology (MoSPI)
- HCES 2022-23 methodology and estimation
- Agricultural Census survey design
- Non-sampling error measurement and reduction
- Bayesian methods in survey estimation
- Machine learning for official statistics
- R Shiny dashboard development for government
- Census 2021 digital enumeration methodology
- Vital statistics and CRVS systems
- Environment statistics and green GDP
- Gender statistics and SEEA framework
- Social sector statistics (education, health)
- Price collection field training (CPI)
- Business Register maintenance
- Trade statistics (EXIM, DGCI&S)
- Administrative data integration
- Record linkage and deduplication
- Survey weighting and calibration
- Big data for official statistics
- Remote sensing for agricultural statistics

**External (~10 additional)**:
- IBM Data Science Professional Certificate (Coursera)
- Python for Data Science, AI & Development (IBM/Coursera)
- Excel Skills for Data Analytics (Macquarie/Coursera)
- Econometrics (Erasmus University/Coursera)
- Spatial Analysis and Satellite Imagery (UC Davis/Coursera)

> See backend team for iGOT API integration to dynamically fetch and verify course catalog.

---

## 8. Data Quality Notes

- All user IDs, employee IDs, and Karmayogi IDs are **fictional demo data** — not real individuals.
- All assessment questions are based on **publicly available MoSPI, NSSTA, and UN documentation**.
- iGOT course IDs `iGOT-CRS-8841`, `iGOT-CRS-9104`, `iGOT-CRS-6420`, `iGOT-CRS-7552` are sourced directly from the frontend `mockData.ts`.
- No real personal data, API keys, or secrets are present in this directory.
- Cross-file references are consistent: every ID referenced as a foreign key exists in its source file.
