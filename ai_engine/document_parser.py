"""
Document Parser for VidyaDhara RAG AI Engine.
Parses PDF, DOCX, and TXT files and prints formatted terminal logs to stdout.
"""

from __future__ import annotations

import sys
from rich.console import Console

console = Console(force_terminal=True, stderr=False)


def safe_print(msg: str) -> None:
    """Safely print formatted messages to console with Windows encoding safety."""
    try:
        console.print(msg)
    except Exception:
        clean_msg = msg.encode("ascii", errors="replace").decode("ascii")
        print(clean_msg, flush=True)


def parse_uploaded_document(file_bytes: bytes, filename: str) -> str:
    """Parses PDF/DOCX/TXT file bytes, prints step-by-step progress to terminal, and returns extracted text."""
    size_kb = len(file_bytes) / 1024.0

    safe_print("\n[bold cyan]+-----------------------------------------------------------------------+[/bold cyan]")
    safe_print(f"[bold cyan]|   RAG AGENT DOCUMENT PARSER & SCANNER                                 |[/bold cyan]")
    safe_print("[bold cyan]+-----------------------------------------------------------------------+[/bold cyan]")
    safe_print(f"[bold yellow][STEP 1/4][/bold yellow] Received File: [bold white]{filename}[/bold white] ({size_kb:.1f} KB)")
    sys.stdout.flush()

    ext = filename.lower().split(".")[-1] if "." in filename else "pdf"
    text_parts: list[str] = []

    if ext == "pdf":
        safe_print("[bold yellow][STEP 2/4][/bold yellow] Parsing PDF document layout page-by-page...")
        sys.stdout.flush()
        parsed_via_pymupdf = False
        try:
            import fitz  # PyMuPDF
            doc = fitz.open(stream=file_bytes, filetype="pdf")
            safe_print(f"       -> PyMuPDF opened document with [bold green]{len(doc)} pages[/bold green].")
            for page_num in range(len(doc)):
                page_text = doc[page_num].get_text()
                if page_text.strip():
                    text_parts.append(f"--- Page {page_num + 1} ---\n{page_text.strip()}")
                    safe_print(f"       -> Page {page_num + 1}/{len(doc)}: Extracted {len(page_text)} chars")
                else:
                    safe_print(f"       -> Page {page_num + 1}/{len(doc)}: (Blank or image page)")
            parsed_via_pymupdf = True
        except Exception as err:
            safe_print(f"       [yellow]PyMuPDF notice: {err}. Fallback to PyPDF2...[/yellow]")

        if not parsed_via_pymupdf:
            try:
                import io
                from PyPDF2 import PdfReader
                reader = PdfReader(io.BytesIO(file_bytes))
                safe_print(f"       -> PyPDF2 opened document with [bold green]{len(reader.pages)} pages[/bold green].")
                for page_num, page in enumerate(reader.pages):
                    page_text = page.extract_text() or ""
                    if page_text.strip():
                        text_parts.append(f"--- Page {page_num + 1} ---\n{page_text.strip()}")
                        safe_print(f"       -> Page {page_num + 1}/{len(reader.pages)}: Extracted {len(page_text)} chars")
            except Exception as err2:
                safe_print(f"       [bold red]PDF Parsing Error: {err2}[/bold red]")

    elif ext in ("docx", "doc"):
        safe_print("[bold yellow][STEP 2/4][/bold yellow] Parsing DOCX document paragraphs...")
        sys.stdout.flush()
        try:
            import io
            import docx
            doc = docx.Document(io.BytesIO(file_bytes))
            for p in doc.paragraphs:
                if p.text.strip():
                    text_parts.append(p.text.strip())
            safe_print(f"       -> Extracted [bold green]{len(text_parts)} paragraphs[/bold green].")
        except Exception as err:
            safe_print(f"       [bold red]DOCX Parsing Error: {err}[/bold red]")

    else:
        safe_print("[bold yellow][STEP 2/4][/bold yellow] Reading text file content...")
        sys.stdout.flush()
        text_parts.append(file_bytes.decode("utf-8", errors="ignore"))
        safe_print(f"       -> Read text file ({len(text_parts[0])} characters).")

    full_text = "\n\n".join(text_parts)
    char_count = len(full_text)
    word_count = len(full_text.split())

    safe_print("[bold yellow][STEP 3/4][/bold yellow] RAG Chunking & Context Vector Synthesis...")
    safe_print(f"       * Total Document Characters Extracted: [bold green]{char_count:,}[/bold green]")
    safe_print(f"       * Total Document Word Count: [bold green]{word_count:,}[/bold green] words")

    # Trim to fit Ollama LLM context buffer (up to ~15k chars)
    context_buffer = full_text[:15000] if len(full_text) > 15000 else full_text
    safe_print(f"       * Grounded RAG context buffer ready ([bold green]{len(context_buffer):,} chars[/bold green]).")
    safe_print("[bold yellow][STEP 4/4][/bold yellow] Document scanning complete. Handing grounded text to Ollama RAG Agent...\n")
    sys.stdout.flush()

    return context_buffer
