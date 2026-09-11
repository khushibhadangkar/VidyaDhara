"""
PDF Extractor module using pypdf for VidyaDhara RAG AI Engine.
Extracts text from uploaded PDF files, validates content, and logs pipeline steps.
"""

from __future__ import annotations

import io
import logging
import sys
import uuid
from typing import Any, TypedDict

import pypdf
from rich.console import Console

logger = logging.getLogger(__name__)
console = Console(force_terminal=True, stderr=False)


def safe_print(msg: str) -> None:
    try:
        console.print(msg)
    except Exception:
        clean_msg = msg.encode("ascii", errors="replace").decode("ascii")
        print(clean_msg, flush=True)


class ParsedPdfResult(TypedDict):
    document_id: str
    filename: str
    page_count: int
    extracted_text_length: int
    preview: str
    extracted_text: str
    source: str


def extract_text_from_pdf(file_bytes: bytes, filename: str) -> ParsedPdfResult:
    """
    Extracts text from PDF bytes using pypdf.
    Rejects empty or unreadable PDFs by raising ValueError with explicit details.
    Prints logging: PDF received -> pages extracted -> characters extracted.
    """
    doc_id = f"doc-{uuid.uuid4().hex[:8]}"

    safe_print("\n[bold cyan]+-----------------------------------------------------------------------+[/bold cyan]")
    safe_print("[bold cyan]|   📄 PDF EXTRACTION PIPELINE (pypdf)                                  |[/bold cyan]")
    safe_print("[bold cyan]+-----------------------------------------------------------------------+[/bold cyan]")
    safe_print(f"[bold yellow]PDF received:[/bold yellow] filename='[bold white]{filename}[/bold white]', size=[bold white]{len(file_bytes):,}[/bold white] bytes, document_id='[bold white]{doc_id}[/bold white]'")
    logger.info("PDF received: filename=%s, size=%d bytes, document_id=%s", filename, len(file_bytes), doc_id)
    sys.stdout.flush()

    if not file_bytes or len(file_bytes) < 10:
        err_msg = f"Uploaded PDF file '{filename}' is empty or zero bytes."
        safe_print(f"[bold red]❌ PDF REJECTED:[/bold red] {err_msg}")
        logger.error("Rejected PDF %s: File is empty or zero-byte.", filename)
        raise ValueError(err_msg)

    try:
        reader = pypdf.PdfReader(io.BytesIO(file_bytes))
    except Exception as exc:
        err_msg = f"Failed to parse PDF '{filename}': Invalid or corrupted PDF file structure ({exc})."
        safe_print(f"[bold red]❌ PDF REJECTED:[/bold red] {err_msg}")
        logger.error("Rejected PDF %s: Failed to parse PDF structure: %s", filename, exc)
        raise ValueError(err_msg) from exc

    page_count = len(reader.pages)
    if page_count == 0:
        err_msg = f"Uploaded PDF '{filename}' contains 0 pages."
        safe_print(f"[bold red]❌ PDF REJECTED:[/bold red] {err_msg}")
        logger.error("Rejected PDF %s: PDF contains 0 pages.", filename)
        raise ValueError(err_msg)

    safe_print(f"[bold yellow]pages extracted:[/bold yellow] [bold green]{page_count}[/bold green] pages found in '{filename}'")
    logger.info("PDF %s: pages extracted = %d", filename, page_count)

    text_pages: list[str] = []
    for i, page in enumerate(reader.pages):
        try:
            page_text = page.extract_text() or ""
            if page_text.strip():
                text_pages.append(f"--- Page {i + 1} ---\n{page_text.strip()}")
                safe_print(f"   ➜ Page {i + 1}/{page_count}: Extracted {len(page_text)} chars")
            else:
                safe_print(f"   ➜ Page {i + 1}/{page_count}: (No readable text)")
        except Exception as page_err:
            logger.warning("Error extracting text from page %d of %s: %s", i + 1, filename, page_err)

    full_text = "\n\n".join(text_pages).strip()
    char_count = len(full_text)

    safe_print(f"[bold yellow]characters extracted:[/bold yellow] [bold green]{char_count:,}[/bold green] characters extracted total.")
    logger.info("PDF %s: characters extracted = %d", filename, char_count)
    sys.stdout.flush()

    # Reject unreadable or image-only PDFs (< 30 characters of extracted text)
    if char_count < 30:
        err_msg = (
            f"Uploaded PDF '{filename}' contains no readable text ({char_count} chars extracted). "
            "It may be a scanned image-only PDF or password-protected document."
        )
        safe_print(f"[bold red]❌ PDF REJECTED:[/bold red] {err_msg}")
        logger.error("Rejected PDF %s: Insufficient readable text extracted (%d chars).", filename, char_count)
        raise ValueError(err_msg)

    preview = full_text[:250].replace("\n", " ") + ("..." if len(full_text) > 250 else "")
    safe_print(f"[bold green]✓ PDF PIPELINE SUCCESS:[/bold green] document_id='[bold white]{doc_id}[/bold white]', preview='{preview[:80]}...'\n")
    sys.stdout.flush()

    return {
        "document_id": doc_id,
        "filename": filename,
        "page_count": page_count,
        "extracted_text_length": char_count,
        "preview": preview,
        "extracted_text": full_text,
        "source": "document/PDF",
    }
