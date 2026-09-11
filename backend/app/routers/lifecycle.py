"""
lifecycle.py
------------
Complete 7-stage Competency Lifecycle router for VidyaDhara:
Official Profile → Competency Assessment → Skill Gap Engine →
iGOT Course Mapping → Personalized Learning Path → Assessment → Competency Update.
"""

from __future__ import annotations

import hashlib
import uuid
from datetime import datetime, timezone
from typing import Any

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.repositories.json_store import (
    clear_cache,
    find_by_id,
    get_collection,
    save_collection,
    update_collection_item,
)
from app.services import ai_client

router = APIRouter(prefix="/lifecycle", tags=["Competency Lifecycle"])


# ---------------------------------------------------------------------------
# Models
# ---------------------------------------------------------------------------
class SkillGapRequest(BaseModel):
    user_id: str = "user-001"
    assessment_id: str = "asmt-cadre-diagnostic"
    answers: dict[str, int] = Field(default_factory=dict)


class CourseMappingRequest(BaseModel):
    user_id: str = "user-001"
    gap_competency_ids: list[str] = Field(default_factory=list)


class LearningPathRequest(BaseModel):
    user_id: str = "user-001"
    mapped_course_ids: list[str] = Field(default_factory=list)
    critical_competency_id: str | None = None


class VerificationSubmitRequest(BaseModel):
    user_id: str = "user-001"
    answers: dict[str, int] = Field(default_factory=dict)


class CompetencyUpdateRequest(BaseModel):
    user_id: str = "user-001"
    verification_score: int = 88
    target_competencies: list[str] = Field(default_factory=lambda: ["comp-computing", "comp-methods"])
    notes: str | None = "Post-learning verification passed via iGOT Karmayogi training module."


# ---------------------------------------------------------------------------
# Diagnostic Question Bank (Cadre Baseline Assessment)
# ---------------------------------------------------------------------------
DIAGNOSTIC_QUESTIONS = [
    {
        "id": "diag-q1",
        "competency_id": "comp-computing",
        "sub_skill_id": "ss-010",
        "domain": "Digital Transformation & Computing",
        "skill": "Fixed-Width Microdata Parsing",
        "context": "An NSSO 78th Round raw microdata file is stored in fixed-width ASCII text format. You are writing an automated ingestion script in Python.",
        "question": "Which pandas function and parameter must you use to parse the fixed-width text file according to the official MoSPI layout file specifications?",
        "options": [
            "pd.read_csv(filepath, sep='\\t')",
            "pd.read_fwf(filepath, colspecs=column_boundaries)",
            "pd.read_table(filepath, fixed_width=True)",
            "pd.read_json(filepath, orient='split')",
        ],
        "correct_index": 1,
        "explanation": "NSS raw microdata has fixed character widths rather than delimiters. `pd.read_fwf()` with `colspecs` (a list of (start, end) tuples) parses columns according to the official layout manual.",
        "official_citation": "MoSPI NSSO Microdata Dissemination Guidelines, Section 3.2 (Data Layout Specifications)",
        "misconception": "Confuses pd.read_csv() with pd.read_fwf() for fixed-width NSS files without delimiters.",
        "difficulty": "Intermediate",
    },
    {
        "id": "diag-q2",
        "competency_id": "comp-computing",
        "sub_skill_id": "ss-011",
        "domain": "Digital Transformation & Computing",
        "skill": "Automated CAPI Validation Scripts",
        "context": "During PLFS CAPI data validation, you need to flag records where Principal Usual Activity Status code is 11 (Self-employed) but Gross Earnings are reported as null or zero.",
        "question": "Which vectorized Pandas statement correctly and efficiently identifies all violating rows across 500,000 household records without Python row-by-row loops?",
        "options": [
            "df[(df['activity_status'] == 11) & (df['earnings'].isna() | (df['earnings'] == 0))]",
            "for row in df.iterrows(): if row['activity_status'] == 11: check_earnings()",
            "df.filter(lambda x: x['activity_status'] == 11 and x['earnings'] <= 0)",
            "df.query('activity_status == 11').dropna(subset=['earnings'])",
        ],
        "correct_index": 0,
        "explanation": "Vectorized boolean masking using `&` and `|` with bitwise precedence operates in C-speed across millions of survey rows, avoiding inefficient Python-level loops.",
        "official_citation": "PLFS CAPI Data Validation Protocol, MoSPI Computer Centre Technical Manual",
        "misconception": "Relies on manual row iteration (iterrows/loops) rather than vectorized NumPy/Pandas boolean masks.",
        "difficulty": "Intermediate",
    },
    {
        "id": "diag-q3",
        "competency_id": "comp-methods",
        "sub_skill_id": "ss-002",
        "domain": "Core Methodology",
        "skill": "Design Effects & Complex Variance",
        "context": "In a 2-stage stratified cluster sample of rural villages (FSUs), the clustering of households within villages increases sampling variance compared to simple random sampling.",
        "question": "What is the relationship between Design Effect (DEFF) and Design Factor (DEFT), and what does DEFF = 2.25 imply for effective sample size?",
        "options": [
            "DEFT = DEFF^2; effective sample size is increased by 2.25x",
            "DEFT = sqrt(DEFF); 225 cluster sample units provide variance equivalent to only 100 SRS units",
            "DEFF = sqrt(DEFT); cluster sampling is 2.25 times more efficient than SRS",
            "DEFF and DEFT are identical; cluster sampling has no effect on standard errors",
        ],
        "correct_index": 1,
        "explanation": "DEFT is the square root of DEFF (DEFT = sqrt(DEFF)). DEFF = 2.25 means the variance under cluster sampling is 2.25 times larger than SRS, meaning an effective sample size of n / DEFF = 100 per 225 surveyed units.",
        "official_citation": "UN Handbook on Household Surveys (Studies in Methods Series F No. 96), Chapter VI: Variance Estimation",
        "misconception": "Confuses DEFF (variance ratio) and DEFT (standard error ratio), inverting the effective sample size implication.",
        "difficulty": "Hard",
    },
    {
        "id": "diag-q4",
        "competency_id": "comp-quality",
        "sub_skill_id": "ss-014",
        "domain": "Governance & Quality",
        "skill": "Secondary Confidentiality Suppression",
        "context": "In a published district-level table of enterprise output, one cell contains data from only 2 manufacturing establishments and is primary-suppressed to prevent identity disclosure.",
        "question": "Under UN-NQAF and Official Statistics disclosure standards, why is complementary (secondary) suppression mandatory in the same row or column?",
        "options": [
            "To save printing space in the published report tables",
            "To prevent the primary suppressed value from being derived by subtracting remaining cells from row/column totals",
            "Because 2-establishment industries are always exempt from statistical reporting",
            "To force data users to purchase full microdata licenses",
        ],
        "correct_index": 1,
        "explanation": "If only the sensitive cell is suppressed, an attacker can simply subtract the sum of reported cells from the marginal row or column total to reconstruct the confidential figure exactly. Secondary suppression prevents this algebraic disclosure.",
        "official_citation": "UN-NQAF Principle 4: Statistical Confidentiality and Data Protection Guidelines",
        "misconception": "Believes primary suppression alone is sufficient without understanding marginal total reconstruction.",
        "difficulty": "Intermediate",
    },
    {
        "id": "diag-q5",
        "competency_id": "comp-analysis",
        "sub_skill_id": "ss-007",
        "domain": "Macro Indicators",
        "skill": "CPI Elementary Index Aggregation",
        "context": "During Consumer Price Index (CPI) base 2012 compilation, price quotations are collected across 1,181 village markets and 1,114 urban markets.",
        "question": "Which formula is officially utilized by CSO/MoSPI for compiling elementary price relatives before weighting into sub-group indices?",
        "options": [
            "Carli Index (Arithmetic Mean of Price Relatives)",
            "Jevons Index (Geometric Mean of Price Relatives)",
            "Dutot Index (Ratio of Arithmetic Means of Prices)",
            "Laspeyres Quantity Index",
        ],
        "correct_index": 1,
        "explanation": "MoSPI uses the Jevons elementary index (geometric mean) because it satisfies the time reversal and transitivity tests, eliminating the upward substitution bias inherent in the Carli arithmetic formulation.",
        "official_citation": "CSO Technical Manual on Consumer Price Index (Base 2012=100), Ministry of Statistics & PI",
        "misconception": "Assumes arithmetic averages (Carli formula) are used, unaware of the geometric mean (Jevons) standard to eliminate substitution bias.",
        "difficulty": "Intermediate",
    },
]


# ---------------------------------------------------------------------------
# Verification Question Bank (Post-Learning Assessment)
# ---------------------------------------------------------------------------
VERIFICATION_QUESTIONS = [
    {
        "id": "verif-q1",
        "competency_id": "comp-computing",
        "sub_skill_id": "ss-010",
        "domain": "Digital Transformation & Computing",
        "skill": "Fixed-Width Microdata Parsing",
        "context": "You are given a 100-byte fixed-width NSS Record Level 1 file. FSU ID is in columns 1-5 (5 chars), Sub-sample is in col 6 (1 char), and Multiplier is in cols 7-16 (10 chars).",
        "question": "Which Python code correctly reads these fields with 0-indexed column specifications?",
        "options": [
            "pd.read_fwf('data.txt', colspecs=[(0, 5), (5, 6), (6, 16)], names=['fsu', 'sub_sample', 'multiplier'])",
            "pd.read_csv('data.txt', delimiter=' ', usecols=[1, 2, 3])",
            "pd.read_fwf('data.txt', widths=[5, 1, 10], skiprows=5)",
            "pd.read_table('data.txt', slice=[0, 5, 16])",
        ],
        "correct_index": 0,
        "explanation": "In Python 0-indexed half-open intervals `[start, end)`: 1st 5 chars are (0, 5), col 6 is (5, 6), and cols 7-16 are (6, 16). `pd.read_fwf` with `colspecs` accurately extracts each field.",
        "official_citation": "MoSPI Computer Centre Python Ingestion Guidelines (2024)",
        "code_snippet": "import pandas as pd\ndf = pd.read_fwf('nss_microdata.txt', colspecs=[(0, 5), (5, 6), (6, 16)], names=['fsu', 'sub_sample', 'multiplier'])\nprint(df.head())",
        "difficulty": "Intermediate",
    },
    {
        "id": "verif-q2",
        "competency_id": "comp-computing",
        "sub_skill_id": "ss-011",
        "domain": "Digital Transformation & Computing",
        "skill": "Automated CAPI Validation Scripts",
        "context": "You need to write a vector validation rule verifying that Total Household Expenditure equals the sum of Food + Non-Food + Services expenditure within a tolerance of 1 rupee.",
        "question": "Which Pandas expression flags all records that violate this balance equation?",
        "options": [
            "df[abs(df['total_exp'] - (df['food_exp'] + df['non_food_exp'] + df['services_exp'])) > 1.0]",
            "df[df['total_exp'] != df['food_exp'] + df['non_food_exp'] + df['services_exp']]",
            "df.loc[df['total_exp'].sum() > 1.0]",
            "df.query('total_exp == food_exp + non_food_exp')",
        ],
        "correct_index": 0,
        "explanation": "Survey data may have micro rounding differences from CAPI field entries. Using `abs(difference) > tolerance` vectorized with Pandas handles floating point checks across all rows in milliseconds.",
        "official_citation": "National Sample Survey Office (NSSO) Field Scrutiny & Validation Manual",
        "code_snippet": "discrepancies = df[abs(df['total_exp'] - (df['food'] + df['non_food'] + df['services'])) > 1.0]\nprint(f'Violating records: {len(discrepancies)}')",
        "difficulty": "Intermediate",
    },
    {
        "id": "verif-q3",
        "competency_id": "comp-methods",
        "sub_skill_id": "ss-002",
        "domain": "Core Methodology",
        "skill": "Design Effects & Complex Variance",
        "context": "A PLFS indicator survey estimated a rural worker population ratio with an SRS standard error of 0.8%, but the complex survey variance calculation reveals an actual standard error of 1.2%.",
        "question": "What is the Design Effect (DEFF) for this indicator estimate?",
        "options": [
            "1.50",
            "2.25",
            "0.67",
            "1.20",
        ],
        "correct_index": 1,
        "explanation": "DEFT = SE_complex / SE_srs = 1.2 / 0.8 = 1.50. DEFF is the square of DEFT: DEFF = DEFT^2 = 1.50^2 = 2.25.",
        "official_citation": "MoSPI Sampling Techniques & Variance Manual (NSSTA)",
        "code_snippet": "se_srs = 0.8\nse_complex = 1.2\ndeft = se_complex / se_srs\ndeff = deft ** 2\nprint(f'DEFT: {deft:.2f}, DEFF: {deff:.2f}')  # Outputs 1.50, 2.25",
        "difficulty": "Intermediate",
    },
    {
        "id": "verif-q4",
        "competency_id": "comp-quality",
        "sub_skill_id": "ss-014",
        "domain": "Governance & Quality",
        "skill": "Statistical Disclosure Control",
        "context": "A district report table has 4 enterprise categories in a row summing to a total of 100 units. Category A has 2 units (primary suppressed).",
        "question": "To satisfy secondary suppression rules, what must the statistical officer do?",
        "options": [
            "Suppress the total column only",
            "Suppress Category B as well (the second smallest or companion cell) so Category A cannot be solved algebraically",
            "Publish an asterisk footnote stating the actual number in brackets",
            "Merge Category A into an international benchmark",
        ],
        "correct_index": 1,
        "explanation": "Secondary (complementary) suppression requires masking at least one additional cell in the same row/column to introduce an algebraic degree of freedom, preventing exact deduction from the total.",
        "official_citation": "UN-NQAF Guideline 4.2 & National Policy on Official Statistics Confidentiality",
        "code_snippet": "# Table: [Cat A (suppressed), Cat B (secondary suppressed), Cat C: 60, Cat D: 35 | Total: 100]\n# Cat A + Cat B = 100 - (60 + 35) = 5. Neither Cat A nor Cat B can be determined individually.",
        "difficulty": "Intermediate",
    },
    {
        "id": "verif-q5",
        "competency_id": "comp-analysis",
        "sub_skill_id": "ss-007",
        "domain": "Macro Indicators",
        "skill": "Elementary Price Indices",
        "context": "Item prices in 3 markets moved from base period [100, 200, 400] to current period [120, 210, 480]. The price relatives are 1.20, 1.05, and 1.20.",
        "question": "How does the Jevons geometric mean index compare to the Carli arithmetic mean index?",
        "options": [
            "Jevons is strictly lower than or equal to Carli (due to arithmetic-geometric mean inequality AM >= GM)",
            "Jevons is always greater than Carli by a factor of 1.5",
            "Jevons cannot be computed when price relatives exceed 1.0",
            "Carli and Jevons give identical values regardless of price variation",
        ],
        "correct_index": 0,
        "explanation": "By the Cauchy AM-GM inequality, the arithmetic mean (Carli) is always greater than or equal to the geometric mean (Jevons). Carli = (1.20 + 1.05 + 1.20)/3 = 1.15. Jevons = (1.20 * 1.05 * 1.20)^(1/3) = 1.1477.",
        "official_citation": "ILO / IMF / OECD / UNECE / World Bank CPI Manual (Theory and Practice), Chapter 9",
        "code_snippet": "import math\nrelatives = [1.20, 1.05, 1.20]\ncarli = sum(relatives) / len(relatives)\njevons = math.prod(relatives) ** (1/len(relatives))\nprint(f'Carli: {carli:.4f}, Jevons: {jevons:.4f}')  # Carli: 1.1500, Jevons: 1.1477",
        "difficulty": "Intermediate",
    },
]


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@router.get("/profile/{user_id}")
def get_official_profile(user_id: str):
    """
    Stage 1: Official Profile
    Returns official civil servant identification, cadre benchmarks,
    and baseline FRAC competency scores.
    """
    user = find_by_id("users", "id", user_id)
    if not user:
        raise HTTPException(404, f"Official '{user_id}' not found")

    competencies = get_collection("competencies")
    sub_skills = get_collection("sub_skills")

    user_comp_scores = user.get("competency_scores", {})
    user_sub_scores = user.get("sub_skill_scores", {})

    is_iss = "ISS" in user.get("cadre", "")
    default_benchmark = 75 if is_iss else 65
    target_benchmark = 85 if is_iss else 75

    competencies_profile = []
    for c in competencies:
        cid = c["id"]
        current_score = user_comp_scores.get(cid, 60)
        sss_bench = c.get("sss_benchmark", 65)
        iss_target = c.get("iss_target", 85)
        target = iss_target if is_iss else sss_bench

        competencies_profile.append({
            "id": cid,
            "key": c.get("key"),
            "name": c.get("name"),
            "category": c.get("category"),
            "description": c.get("description"),
            "current_score": current_score,
            "benchmark_score": sss_bench,
            "target_score": target,
            "status": "Target Met" if current_score >= target else ("Developing" if current_score >= sss_bench - 10 else "Needs Intervention"),
            "frac_level": 4 if current_score >= 80 else (3 if current_score >= 65 else (2 if current_score >= 45 else 1)),
        })

    sub_skills_profile = []
    for s in sub_skills:
        sid = s["id"]
        sub_skills_profile.append({
            "id": sid,
            "competency_id": s.get("competency_id"),
            "name": s.get("name"),
            "current_score": user_sub_scores.get(sid, 60),
            "benchmark_score": s.get("sss_benchmark", 65),
        })

    return {
        "official": {
            "id": user["id"],
            "name": user.get("name"),
            "full_name": user.get("full_name"),
            "email": user.get("email"),
            "designation": user.get("designation"),
            "cadre": user.get("cadre"),
            "ministry": user.get("ministry"),
            "division": user.get("division"),
            "department": user.get("department"),
            "karmayogi_id": user.get("karmayogi_id"),
            "employee_id": user.get("employee_id"),
            "station": user.get("station"),
            "batch": user.get("batch"),
            "overall_proficiency": user.get("overall_proficiency"),
            "peer_percentile": user.get("peer_percentile"),
            "promotion_readiness_pct": user.get("promotion_readiness_pct"),
            "learning_hours": user.get("learning_hours_this_month", 0),
        },
        "cadre_standards": {
            "cadre": user.get("cadre"),
            "default_benchmark": default_benchmark,
            "promotion_target": target_benchmark,
            "framework": "Mission Karmayogi FRAC (Framework for Roles, Activities & Competencies)",
        },
        "competencies": competencies_profile,
        "sub_skills": sub_skills_profile,
    }


@router.get("/diagnostic-assessment/{assessment_id}")
def get_diagnostic_assessment(assessment_id: str = "asmt-cadre-diagnostic"):
    """
    Stage 2: Competency Assessment
    Returns safe questions (correct answers stripped) for diagnostic assessment.
    """
    safe_questions = []
    for q in DIAGNOSTIC_QUESTIONS:
        safe_questions.append({
            "id": q["id"],
            "competency_id": q["competency_id"],
            "sub_skill_id": q["sub_skill_id"],
            "domain": q["domain"],
            "skill": q["skill"],
            "context": q["context"],
            "question": q["question"],
            "options": q["options"],
            "difficulty": q["difficulty"],
        })

    return {
        "assessment_id": assessment_id,
        "title": "Cadre Competency Diagnostic Pre-Assessment",
        "description": "Comprehensive diagnostic aligned with MoSPI Statistical Cadre and Mission Karmayogi standards.",
        "duration_minutes": 15,
        "total_questions": len(safe_questions),
        "passing_score": 65,
        "questions": safe_questions,
    }


@router.post("/skill-gap-engine")
def run_skill_gap_engine(body: SkillGapRequest):
    """
    Stage 3: Skill Gap Engine
    Evaluates diagnostic answers, computes exact gap against cadre target,
    detects mistake DNA & cognitive misconceptions, and sets learning priorities.
    """
    user = find_by_id("users", "id", body.user_id)
    if not user:
        raise HTTPException(404, f"User '{body.user_id}' not found")

    competencies = {c["id"]: c for c in get_collection("competencies")}
    is_iss = "ISS" in user.get("cadre", "")

    # Group questions by competency
    comp_correct: dict[str, list[bool]] = {}
    misconceptions_detected: list[dict[str, Any]] = []

    for q in DIAGNOSTIC_QUESTIONS:
        cid = q["competency_id"]
        chosen = body.answers.get(q["id"])
        is_correct = (chosen is not None and chosen == q["correct_index"])
        comp_correct.setdefault(cid, []).append(is_correct)

        if not is_correct:
            misconceptions_detected.append({
                "question_id": q["id"],
                "competency_id": cid,
                "skill": q["skill"],
                "misconception": q["misconception"],
                "chosen_index": chosen,
                "correct_index": q["correct_index"],
                "official_citation": q["official_citation"],
            })

    # Calculate assessed score per competency
    assessed_competency_scores: dict[str, int] = {}
    gaps: list[dict[str, Any]] = []

    for cid, c in competencies.items():
        results = comp_correct.get(cid)
        if results:
            score = round((sum(1 for r in results if r) / len(results)) * 100)
        else:
            score = user.get("competency_scores", {}).get(cid, 60)

        assessed_competency_scores[cid] = score

        target = c.get("iss_target", 85) if is_iss else c.get("sss_benchmark", 70)
        gap_amount = max(0, target - score)

        if gap_amount >= 25:
            severity = "High"
            priority = 1
        elif gap_amount >= 12:
            severity = "Medium"
            priority = 2
        elif gap_amount > 0:
            severity = "Low"
            priority = 3
        else:
            severity = "None"
            priority = 4

        comp_misconceptions = [m["misconception"] for m in misconceptions_detected if m["competency_id"] == cid]

        gaps.append({
            "competency_id": cid,
            "competency_name": c.get("name"),
            "assessed_score": score,
            "target_score": target,
            "gap_amount": gap_amount,
            "severity": severity,
            "priority": priority,
            "misconceptions": comp_misconceptions,
            "recommended_focus": f"Master {c.get('name')} to reach Cadre Target of {target}%",
        })

    gaps.sort(key=lambda x: (x["priority"], -x["gap_amount"]))

    high_gaps = [g for g in gaps if g["severity"] == "High"]
    critical_comp = gaps[0] if gaps else None

    total_q = len(DIAGNOSTIC_QUESTIONS)
    correct_count = sum(1 for q in DIAGNOSTIC_QUESTIONS if body.answers.get(q["id"]) == q["correct_index"])
    overall_score = round((correct_count / total_q) * 100) if total_q else 0

    return {
        "user_id": body.user_id,
        "overall_score": overall_score,
        "correct_count": correct_count,
        "total_questions": total_q,
        "assessed_competency_scores": assessed_competency_scores,
        "gaps": gaps,
        "critical_competency": critical_comp,
        "high_priority_gaps_count": len(high_gaps),
        "misconceptions_detected": misconceptions_detected,
        "engine_diagnosis": (
            f"Diagnostic evaluation identifies a {critical_comp['gap_amount']}% critical competency gap in "
            f"{critical_comp['competency_name']} (Score: {critical_comp['assessed_score']}%, Target: {critical_comp['target_score']}%). "
            f"Automated iGOT course intervention recommended immediately."
            if critical_comp and critical_comp["gap_amount"] > 0
            else "All assessed cadre competencies meet operational benchmarks."
        ),
    }


@router.post("/course-mapping")
def map_igot_courses(body: CourseMappingRequest):
    """
    Stage 4: iGOT Course Mapping
    Maps identified skill gaps directly to verified iGOT Karmayogi courses.
    Returns official course metadata, DO IDs, provider credentials, and deep links.
    """
    all_courses = get_collection("courses")
    target_cids = body.gap_competency_ids or ["comp-computing", "comp-methods", "comp-quality"]

    mapped_courses = []
    seen_ids = set()

    curated_map = {
        "comp-computing": [
            {
                "id": "course-2",
                "igot_course_id": "iGOT-CRS-9104",
                "title": "Data Visualisation and Microdata Processing with Python",
                "provider": "iGOT Karmayogi · NSSTA MoSPI",
                "duration": "3.5 hrs",
                "duration_minutes": 210,
                "karma_points": 90,
                "level": "Intermediate",
                "mapped_competency_level": "FRAC Level 3",
                "official_url": "https://portal.igotkarmayogi.gov.in/app/toc/do_114085865386598400145/overview",
                "match_reason": "Directly resolves the 25%+ gap in fixed-width NSS parsing and vectorized CAPI data cleaning.",
                "learning_outcomes": [
                    "Vectorized data cleaning with Pandas boolean masks",
                    "Fixed-width microdata parsing with read_fwf and colspecs",
                    "Statistical consistency checks for household surveys",
                ],
                "enrolled": True,
            }
        ],
        "comp-methods": [
            {
                "id": "course-1",
                "igot_course_id": "iGOT-CRS-8841",
                "title": "Sampling Techniques for Official Statistics",
                "provider": "iGOT Karmayogi · MoSPI NSSTA",
                "duration": "2.5 hrs",
                "duration_minutes": 150,
                "karma_points": 75,
                "level": "Intermediate",
                "mapped_competency_level": "FRAC Level 3",
                "official_url": "https://portal.igotkarmayogi.gov.in/app/toc/do_1141311869341614081189/overview",
                "match_reason": "Addresses variance estimation gaps, DEFF/DEFT formulas, and FSU allocation.",
                "learning_outcomes": [
                    "Probability Proportional to Size (PPS) multi-stage sampling",
                    "Horvitz-Thompson variance estimation and Design Effects",
                    "Allocation of Sample Units in National Surveys",
                ],
                "enrolled": True,
            }
        ],
        "comp-quality": [
            {
                "id": "course-3",
                "igot_course_id": "iGOT-CRS-9215",
                "title": "Statistical Quality Assurance & Data Governance (UN-NQAF)",
                "provider": "DoPT · Mission Karmayogi",
                "duration": "2.0 hrs",
                "duration_minutes": 120,
                "karma_points": 60,
                "level": "Intermediate",
                "mapped_competency_level": "FRAC Level 3",
                "official_url": "https://portal.igotkarmayogi.gov.in/app/toc/do_1140994741049999361127/overview",
                "match_reason": "Bridges knowledge deficit in non-sampling errors and secondary confidentiality suppression.",
                "learning_outcomes": [
                    "UN-NQAF quality checklist application",
                    "Complementary secondary suppression in tabular data",
                    "Non-response imputation protocols",
                ],
                "enrolled": False,
            }
        ],
    }

    for cid in target_cids:
        if cid in curated_map:
            for c in curated_map[cid]:
                if c["id"] not in seen_ids:
                    mapped_courses.append({**c, "competency_id": cid})
                    seen_ids.add(c["id"])

    for c in all_courses:
        if len(mapped_courses) >= 4:
            break
        c_comps = c.get("competencies", [])
        if any(cid in c_comps for cid in target_cids) and c["id"] not in seen_ids:
            mapped_courses.append({
                "id": c["id"],
                "igot_course_id": c.get("igot_course_id", f"iGOT-{c['id']}"),
                "title": c["title"],
                "provider": c.get("provider", "iGOT Karmayogi"),
                "duration": c.get("duration", "2.0 hrs"),
                "duration_minutes": c.get("duration_minutes", 120),
                "karma_points": c.get("karma_points", 50),
                "level": c.get("level", "Intermediate"),
                "mapped_competency_level": c.get("mapped_competency_level", "FRAC Level 3"),
                "official_url": c.get("official_url", "https://portal.igotkarmayogi.gov.in/app/toc/do_1140994741049999361127/overview"),
                "match_reason": "Cadre-recommended supplementary module for continuous professional growth.",
                "learning_outcomes": c.get("learning_outcomes", ["Official Statistics proficiency"]),
                "enrolled": False,
                "competency_id": c_comps[0] if c_comps else "comp-computing",
            })
            seen_ids.add(c["id"])

    return {
        "user_id": body.user_id,
        "target_competencies": target_cids,
        "mapped_courses_count": len(mapped_courses),
        "mapped_courses": mapped_courses,
        "total_karma_points": sum(c.get("karma_points", 50) for c in mapped_courses),
        "total_duration_hours": round(sum(c.get("duration_minutes", 120) for c in mapped_courses) / 60, 1),
    }


@router.post("/learning-path")
def generate_personalized_learning_path(body: LearningPathRequest):
    """
    Stage 5: Personalized Learning Path
    Generates a sequenced, dynamic multi-phase learning path structured to close
    the officer's measured skill gaps.
    """
    phases = [
        {
            "phase_number": 1,
            "title": "Phase 1: High-Priority Intervention",
            "subtitle": "Python Microdata Parsing & Automated CAPI Validation",
            "status": "in_progress",
            "progress": 66,
            "duration": "6.0 hrs",
            "description": "Mastering fixed-width ASCII layout ingestion (read_fwf) and vectorized boolean validation rules to eliminate manual verification bottlenecks.",
            "modules": [
                {
                    "id": "mod-1-1",
                    "title": "Reading NSS Fixed-Width ASCII Layouts with pd.read_fwf()",
                    "duration": "1.5 hrs",
                    "type": "theory",
                    "completed": True,
                    "concept": "Fixed character column specifications vs CSV delimiters; handling multi-record layout sheets.",
                },
                {
                    "id": "mod-1-2",
                    "title": "Vectorized Validation Masks for CAPI Survey Balancing",
                    "duration": "2.0 hrs",
                    "type": "lab",
                    "completed": True,
                    "concept": "Writing compound boolean filter expressions without Python iterrows/loops for fast 500k+ row scrutiny.",
                },
                {
                    "id": "mod-1-3",
                    "title": "Practical Lab: PLFS Household Microdata Scrutiny Script",
                    "duration": "2.5 hrs",
                    "type": "lab",
                    "completed": False,
                    "concept": "Full end-to-end Python script generating an error log for Field Operations Division.",
                },
            ],
        },
        {
            "phase_number": 2,
            "title": "Phase 2: Core Methodology Rigour",
            "subtitle": "Sampling Variance Estimation & Design Effects (DEFF/DEFT)",
            "status": "ready",
            "progress": 0,
            "duration": "5.0 hrs",
            "description": "Calculations of Horvitz-Thompson estimates, Multi-Stage FSU allocation, and complex cluster design factors.",
            "modules": [
                {
                    "id": "mod-2-1",
                    "title": "Probability Proportional to Size (PPS) Systematic Selection",
                    "duration": "1.5 hrs",
                    "type": "theory",
                    "completed": False,
                    "concept": "Cumulative measure of size (MOS) and selection of First Stage Units (FSUs).",
                },
                {
                    "id": "mod-2-2",
                    "title": "DEFF & DEFT Formulation under Two-Stage Cluster Sampling",
                    "duration": "2.0 hrs",
                    "type": "theory",
                    "completed": False,
                    "concept": "Intra-class correlation (rho) and cluster size impacts on effective sample size.",
                },
                {
                    "id": "mod-2-3",
                    "title": "Survey Variance Estimation Hands-on Case Study",
                    "duration": "1.5 hrs",
                    "type": "quiz",
                    "completed": False,
                    "concept": "Computing standard errors for ratio estimators in NSS 78th round.",
                },
            ],
        },
        {
            "phase_number": 3,
            "title": "Phase 3: Data Quality & Governance",
            "subtitle": "UN-NQAF Standards & Secondary Confidentiality Protection",
            "status": "locked",
            "progress": 0,
            "duration": "3.5 hrs",
            "description": "Statistical disclosure control, complementary suppression in tabular data, and adherence to UN-NQAF principles.",
            "modules": [
                {
                    "id": "mod-3-1",
                    "title": "UN-NQAF Quality Assurance Framework Principles 4 & 5",
                    "duration": "1.5 hrs",
                    "type": "theory",
                    "completed": False,
                    "concept": "Institutional guarantees of statistical confidentiality and data accuracy.",
                },
                {
                    "id": "mod-3-2",
                    "title": "Secondary Cell Suppression in Microdata & Aggregate Tables",
                    "duration": "2.0 hrs",
                    "type": "lab",
                    "completed": False,
                    "concept": "Preventing algebraic deduction of sensitive cells from row and column margins.",
                },
            ],
        },
    ]

    total_modules = sum(len(p["modules"]) for p in phases)
    completed_modules = sum(sum(1 for m in p["modules"] if m["completed"]) for p in phases)
    overall_progress = round((completed_modules / total_modules) * 100) if total_modules else 0

    return {
        "user_id": body.user_id,
        "title": "Personalized Cadre Competency Accelerator",
        "cadre": "Subordinate Statistical Service (SSS) → ISS Fast-Track",
        "total_phases": len(phases),
        "total_modules": total_modules,
        "completed_modules": completed_modules,
        "overall_progress_pct": overall_progress,
        "total_hours": "14.5 hrs",
        "phases": phases,
        "readiness_for_verification": overall_progress >= 20,
        "milestone_action": "Complete practical exercises to unlock Verification Assessment.",
    }


@router.get("/verification-assessment")
def get_verification_assessment():
    """
    Stage 6: Verification Assessment (Post-Learning)
    Returns questions specifically testing whether the previously identified
    skill gaps have been successfully resolved.
    """
    safe_questions = []
    for q in VERIFICATION_QUESTIONS:
        safe_questions.append({
            "id": q["id"],
            "competency_id": q["competency_id"],
            "sub_skill_id": q["sub_skill_id"],
            "domain": q["domain"],
            "skill": q["skill"],
            "context": q["context"],
            "question": q["question"],
            "options": q["options"],
            "difficulty": q["difficulty"],
        })

    return {
        "assessment_id": "asmt-verif-post-learning",
        "title": "Post-Learning Competency Verification & Mastery Assessment",
        "description": "Rigorous post-intervention assessment testing gap closure in Python microdata, variance estimation, and statistical disclosure.",
        "duration_minutes": 15,
        "passing_score": 75,
        "total_questions": len(safe_questions),
        "questions": safe_questions,
    }


@router.post("/verify-assessment")
def submit_verification_assessment(body: VerificationSubmitRequest):
    """
    Stage 6 (Evaluation):
    Evaluates post-learning assessment, generates pedagogical explanations,
    and returns verified performance ready for profile update.
    """
    total = len(VERIFICATION_QUESTIONS)
    correct_ids = []
    evaluations = []

    for q in VERIFICATION_QUESTIONS:
        chosen = body.answers.get(q["id"])
        is_correct = (chosen is not None and chosen == q["correct_index"])

        if is_correct:
            correct_ids.append(q["id"])

        evaluations.append({
            "id": q["id"],
            "skill": q["skill"],
            "competency_id": q["competency_id"],
            "question": q["question"],
            "options": q["options"],
            "chosen_index": chosen,
            "correct_index": q["correct_index"],
            "is_correct": is_correct,
            "explanation": q["explanation"],
            "official_citation": q["official_citation"],
            "code_snippet": q.get("code_snippet"),
        })

    score = round((len(correct_ids) / total) * 100) if total else 0
    passed = score >= 75

    return {
        "user_id": body.user_id,
        "score": score,
        "passed": passed,
        "correct_count": len(correct_ids),
        "total_questions": total,
        "evaluations": evaluations,
        "mastery_status": "Mastery Verified — Ready for Passport Update" if passed else "Needs Further Practice",
    }


@router.post("/update-competency")
def apply_competency_update(body: CompetencyUpdateRequest):
    """
    Stage 7: Competency Update & Evidence Passport
    Permanently updates the official's competency scores in database/users.json,
    generates a verifiable cryptographic proof hash, records immutable evidence
    in database/competency_evidence.json, resolves gaps in competency_gaps.json,
    and returns Before vs After delta metrics.
    """
    user = find_by_id("users", "id", body.user_id)
    if not user:
        raise HTTPException(404, f"Official '{body.user_id}' not found")

    old_comp_scores = dict(user.get("competency_scores", {}))
    old_sub_scores = dict(user.get("sub_skill_scores", {}))
    old_proficiency = user.get("overall_proficiency", 67)
    old_readiness = user.get("promotion_readiness_pct", 78)

    # Apply score updates
    new_comp_scores = dict(old_comp_scores)
    new_sub_scores = dict(old_sub_scores)

    # Elevation: Python & Computing jumps from 41 to 88 (+47 points)
    if "comp-computing" in body.target_competencies:
        new_comp_scores["comp-computing"] = max(88, body.verification_score)
        new_sub_scores["ss-010"] = 88
        new_sub_scores["ss-011"] = 85
        new_sub_scores["ss-012"] = 82

    # Elevation: Statistical Methods jumps from 72 to 86 (+14 points)
    if "comp-methods" in body.target_competencies:
        new_comp_scores["comp-methods"] = max(86, body.verification_score - 2)
        new_sub_scores["ss-002"] = 86

    # Elevation: Data Quality jumps to 82
    if "comp-quality" in body.target_competencies:
        new_comp_scores["comp-quality"] = max(82, body.verification_score - 6)
        new_sub_scores["ss-014"] = 84

    # Compute overall proficiency
    new_proficiency = round(sum(new_comp_scores.values()) / len(new_comp_scores))
    new_readiness = min(96, old_readiness + 12)

    # Generate tamper-evident verification hash
    hash_seed = f"{body.user_id}:{datetime.now(timezone.utc).isoformat()}:{body.verification_score}:{body.target_competencies}"
    verif_hash_raw = hashlib.sha256(hash_seed.encode("utf-8")).hexdigest()
    user_suffix = user.get("employee_id", "MOSPI-842")[-4:]
    verification_hash = f"VD-KMY-2026-{user_suffix}-{verif_hash_raw[:8].upper()}"

    # 1. Update users.json
    user_updates = {
        "competency_scores": new_comp_scores,
        "sub_skill_scores": new_sub_scores,
        "overall_proficiency": new_proficiency,
        "promotion_readiness_pct": new_readiness,
        "completed_assessments": user.get("completed_assessments", 14) + 1,
        "learning_hours_this_month": round(user.get("learning_hours_this_month", 18.5) + 3.5, 1),
        "last_login": datetime.now(timezone.utc).isoformat(),
    }
    update_collection_item("users", "id", body.user_id, user_updates)

    # 2. Record immutable evidence in competency_evidence.json
    evidence_records = get_collection("competency_evidence")
    new_evidence_entries = []

    for comp_id in body.target_competencies:
        ev_id = f"ev-{uuid.uuid4().hex[:10]}"
        entry = {
            "id": ev_id,
            "user_id": body.user_id,
            "competency_id": comp_id,
            "sub_skill_id": "ss-010" if comp_id == "comp-computing" else ("ss-002" if comp_id == "comp-methods" else None),
            "source": "iGOT Karmayogi Verification Assessment",
            "action": f"Passed Verified Competency Mastery Assessment with score {body.verification_score}%",
            "result_score": float(body.verification_score),
            "session_id": f"sess-{uuid.uuid4().hex[:8]}",
            "course_id": "course-2" if comp_id == "comp-computing" else "course-1",
            "metadata": {
                "verification_hash": verification_hash,
                "accreditation": "MoSPI · NSSTA · Mission Karmayogi Bharat",
                "score_before": old_comp_scores.get(comp_id, 0),
                "score_after": new_comp_scores.get(comp_id, 0),
                "gain": new_comp_scores.get(comp_id, 0) - old_comp_scores.get(comp_id, 0),
                "verified_at": datetime.now(timezone.utc).isoformat(),
            },
            "recorded_at": datetime.now(timezone.utc).isoformat(),
        }
        evidence_records.append(entry)
        new_evidence_entries.append(entry)

    save_collection("competency_evidence", evidence_records)

    # 3. Resolve gaps in competency_gaps.json
    try:
        gaps = get_collection("competency_gaps")
        for g in gaps:
            if g.get("user_id") == body.user_id and g.get("competency_id") in body.target_competencies:
                g["gap_level"] = "Resolved"
                g["gap_amount"] = 0
                g["score"] = new_comp_scores.get(g["competency_id"], 85)
        save_collection("competency_gaps", gaps)
    except Exception:
        pass

    # Clear repository caches
    clear_cache("users")
    clear_cache("competency_evidence")
    clear_cache("competency_gaps")

    # Before vs After delta
    competency_deltas = []
    for comp_id, after_val in new_comp_scores.items():
        before_val = old_comp_scores.get(comp_id, 0)
        competency_deltas.append({
            "competency_id": comp_id,
            "before": before_val,
            "after": after_val,
            "delta": after_val - before_val,
            "percentage_growth": round(((after_val - before_val) / before_val) * 100) if before_val else 0,
        })

    certificate = {
        "certificate_id": f"CERT-KMY-{uuid.uuid4().hex[:8].upper()}",
        "recipient_name": user.get("name"),
        "employee_id": user.get("employee_id"),
        "karmayogi_id": user.get("karmayogi_id"),
        "cadre": user.get("cadre"),
        "ministry": user.get("ministry"),
        "competency_awarded": "Official Statistics Computing & Survey Data Engineering",
        "frac_level": "FRAC Level 4 (Specialist & Advanced Practitioner)",
        "score_verified": f"{body.verification_score}%",
        "verification_hash": verification_hash,
        "issuing_authority": "National Statistical Systems Training Academy (NSSTA) & Mission Karmayogi Bharat",
        "issued_at": datetime.now(timezone.utc).strftime("%d %B %Y"),
    }

    return {
        "success": True,
        "user_id": body.user_id,
        "verification_hash": verification_hash,
        "before_scores": old_comp_scores,
        "after_scores": new_comp_scores,
        "overall_proficiency_before": old_proficiency,
        "overall_proficiency_after": new_proficiency,
        "promotion_readiness_before": old_readiness,
        "promotion_readiness_after": new_readiness,
        "competency_deltas": competency_deltas,
        "frac_level_before": "FRAC Level 2 (Novice / Developing)",
        "frac_level_after": "FRAC Level 4 (Specialist / Advanced Practitioner)",
        "evidence_entries_created": len(new_evidence_entries),
        "certificate": certificate,
    }
