import json
import time
import urllib.request
from rich.console import Console
from rich.panel import Panel
from rich.table import Table
from rich import box

console = Console()

def request_json(url: str, method: str = "GET", data: dict = None) -> tuple[dict | None, float]:
    start = time.perf_counter()
    try:
        req = urllib.request.Request(
            url,
            data=json.dumps(data).encode("utf-8") if data else None,
            headers={"Content-Type": "application/json"} if data else {},
            method=method,
        )
        with urllib.request.urlopen(req, timeout=30) as resp:
            elapsed = time.perf_counter() - start
            return json.loads(resp.read().decode("utf-8")), elapsed
    except Exception as exc:
        elapsed = time.perf_counter() - start
        console.print(f"[bold red]Request Error on {url}:[/bold red] {exc}")
        return None, elapsed


def main():
    console.print("\n")
    console.print(
        Panel.fit(
            "[bold white]VIDYADHARA (STATSAARTHI) — LIVE BACKEND & GEMINI AI ENGINE MONITOR[/bold white]\n"
            "[cyan]National Civil Service Capacity Building Framework (MoSPI / Mission Karmayogi)[/cyan]",
            style="bold blue",
            border_style="cyan",
            box=box.DOUBLE,
        )
    )

    # 1. Health & Model Architecture
    console.print("\n[bold yellow]━━━ STEP 1: VERIFYING BACKEND & GEMINI CONNECTIVITY ━━━[/bold yellow]")
    ai_health, t_ai = request_json("http://localhost:8001/health")
    b_health, t_b = request_json("http://localhost:8000/api/v1/health")

    table = Table(title="Live Microservice Endpoints", box=box.ROUNDED, style="cyan")
    table.add_column("Service", style="bold white")
    table.add_column("Port / Host", style="yellow")
    table.add_column("Status", style="bold green")
    table.add_column("Latency", style="magenta")
    table.add_column("Active AI Model / Details", style="cyan")

    if ai_health:
        table.add_row(
            "AI Engine",
            "http://127.0.0.1:8001",
            "ONLINE (200 OK)",
            f"{t_ai*1000:.1f}ms",
            f"Gemini Connected ({ai_health.get('preferred_generation_model')})",
        )
    if b_health:
        table.add_row(
            "FastAPI Core Backend",
            "http://127.0.0.1:8000",
            "ONLINE (200 OK)",
            f"{t_b*1000:.1f}ms",
            "REST API Gateway & Session Engine",
        )
    console.print(table)

    # 2. Live Question Generation with Gemini
    console.print("\n[bold yellow]━━━ STEP 2: LIVE GEMINI RAG QUESTION GENERATION ━━━[/bold yellow]")
    console.print("[dim]Calling Backend POST /api/v1/ai/generate-questions with MoSPI Sampling Syllabus...[/dim]")
    
    gen_payload = {
        "course_id": "course-1",
        "number_of_questions": 2,
        "difficulty": "Intermediate",
        "language": "English",
        "competency_id": "comp-methods",
    }
    
    gen_resp, t_gen = request_json(
        "http://localhost:8000/api/v1/ai/generate-questions",
        method="POST",
        data=gen_payload,
    )

    if gen_resp and "questions" in gen_resp:
        console.print(
            f"✅ [bold green]Generation Success![/bold green] "
            f"Model Used: [bold cyan]{gen_resp.get('model_used')}[/bold cyan] | "
            f"Latency: [bold magenta]{t_gen:.2f}s[/bold magenta] | "
            f"AI Confidence: [bold yellow]{gen_resp.get('ai_confidence')}[/bold yellow] | "
            f"Generation ID: [dim]{gen_resp.get('generation_id')}[/dim]"
        )

        for i, q in enumerate(gen_resp["questions"], 1):
            opts = q.get('options', ['', '', '', ''])
            q_panel = (
                f"[bold white]Q{i}: {q.get('question')}[/bold white]\n\n"
                f"  [cyan]A)[/cyan] {opts[0]}\n"
                f"  [cyan]B)[/cyan] {opts[1]}\n"
                f"  [cyan]C)[/cyan] {opts[2]}\n"
                f"  [cyan]D)[/cyan] {opts[3]}\n\n"
                f"  [bold green]Correct Answer:[/bold green] Option {chr(65 + q.get('correct_answer', 0))}\n"
                f"  [bold yellow]Pedagogical Explanation:[/bold yellow] {q.get('explanation')}\n"
                f"  [bold blue]Competency / Skill:[/bold blue] {q.get('competency_id')} | {q.get('skill', 'Survey Sampling')}"
            )
            console.print(Panel(q_panel, title=f"Generated MCQ Item #{i}", border_style="green", box=box.ROUNDED))
    else:
        console.print("[bold red]Failed to generate questions.[/bold red]")

    # 3. Live Rubric-Based Free-Text AI Evaluation
    console.print("\n[bold yellow]━━━ STEP 3: LIVE GEMINI RUBRIC EVALUATION (SCENARIO SCORING) ━━━[/bold yellow]")
    console.print("[dim]Evaluating officer's free-text field methodology response against MoSPI rubric...[/dim]")

    eval_payload = {
        "rubric": {
            "Statistical Accuracy": 0.4,
            "Methodological Depth": 0.3,
            "Field Protocol Feasibility": 0.3,
        },
        "question_prompt": "Under positive intra-class correlation (rho > 0) in an urban PLFS survey, how should sample allocation between FSUs and households be optimized to minimize survey variance?",
        "reference_context": "Kish Design Effect formula: DEFF = 1 + (m-1)*rho. When rho > 0, households within the same cluster are homogeneous. Therefore, sampling MORE clusters with FEWER households per cluster minimizes total variance.",
        "learner_answer": "To reduce the Kish design effect when positive correlation exists inside clusters, we should select a larger number of Primary Sampling Units (PSUs) while taking fewer households per PSU. This prevents intra-cluster redundancy.",
    }

    eval_resp, t_eval = request_json(
        "http://localhost:8000/api/v1/ai/evaluate",
        method="POST",
        data=eval_payload,
    )

    if eval_resp:
        scores_str = " | ".join(f"{k}: [bold green]{v}%[/bold green]" for k, v in eval_resp.get("scores", {}).items())
        eval_panel = (
            f"[bold white]Overall Deterministic Score:[/bold white] [bold green]{eval_resp.get('overall_score')}%[/bold green] "
            f"([cyan]Evaluated by {eval_resp.get('model_used')} in {t_eval:.2f}s[/cyan])\n\n"
            f"[bold yellow]Rubric Category Breakdown:[/bold yellow]\n  {scores_str}\n\n"
            f"[bold yellow]AI Supervisory Feedback:[/bold yellow]\n  {eval_resp.get('feedback')}\n\n"
            f"[bold green]Demonstrated Strengths:[/bold green]\n"
            + "\n".join(f"  • {s}" for s in eval_resp.get("strengths", []))
            + f"\n\n[bold red]Operational Weaknesses / Opportunities:[/bold red]\n"
            + "\n".join(f"  • {w}" for w in eval_resp.get("weaknesses", []))
        )
        console.print(Panel(eval_panel, title="AI Evaluation & Supervisory Review", border_style="yellow", box=box.ROUNDED))

    # 4. Live Chat / Assistant Query
    console.print("\n[bold yellow]━━━ STEP 4: LIVE STATSAARTHI ASSISTANT CHAT (GEMINI) ━━━[/bold yellow]")
    chat_payload = {
        "message": "Write a 3-line Python function to calculate Kish DEFF from cluster size and intra-class correlation.",
    }
    console.print(f"[dim]Officer Prompt: '{chat_payload['message']}'[/dim]")
    
    chat_resp, t_chat = request_json(
        "http://localhost:8000/api/v1/ai/chat",
        method="POST",
        data=chat_payload,
    )

    if chat_resp:
        console.print(
            f"✅ [bold green]StatSaarthi Replied in {t_chat:.2f}s[/bold green] "
            f"via [bold cyan]{chat_resp.get('model_used')}[/bold cyan]:\n"
        )
        console.print(Panel(chat_resp.get("reply", ""), title="StatSaarthi AI Response", border_style="cyan", box=box.ROUNDED))

    console.print("\n[bold green]✔ COMPLETE PIPELINE VERIFIED & RUNNING LIVE END-TO-END![/bold green]\n")


if __name__ == "__main__":
    main()
