#!/usr/bin/env python3
"""
Convert 'THE CONFERENCE OF BIRDS.txt' (OCR'd text from the 1954 C.S. Nott
translation) into clean Markdown.

Handles:
  - Stripping page numbers like ( 2 ), (viii), (lo), (lO) etc.
  - Removing stray standalone numbers/letters that are page artifacts
  - Detecting main section headers (I. INVOCATION, II. THE BIRDS ASSEMBLE, etc.)
  - Detecting sub-section headers (ALL CAPS story/speech titles)
  - Joining wrapped lines within paragraphs
  - Cleaning common OCR artifacts (^, backslash-X, broken words)
  - Producing a front-matter block from the title page metadata
  - Outputting well-structured Markdown
"""

import re
import sys
from pathlib import Path


# ---------------------------------------------------------------------------
# 1. Configuration
# ---------------------------------------------------------------------------

INPUT_FILE = Path(__file__).parent.parent.parent.parent / "THE CONFERENCE OF BIRDS.txt"
OUTPUT_FILE = Path(__file__).parent / "the-conference-of-birds.md"

# Main structural sections of the book (regex patterns)
MAIN_SECTIONS = [
    (r"^FOREWORD$", "Foreword"),
    (r"^FOREl?\^?ORD$", "Foreword"),  # OCR variant
    (r"^I\.\s*INVOCATION$", "I. Invocation"),
    (r"^II\.\s*THE BIRDS ASSEMBLE$", "II. The Birds Assemble"),
    (r"^III\.\s*THE CONFERENCE OF THE BIRDS$", "III. The Conference of the Birds"),
    (r"^EPILOGUE$", "Epilogue"),
    (r"^ATTAR$", "Attar"),
    (r"^A NOTE ON THE SUFIS$", "A Note on the Sufis"),
    (r"^GLOSSARY$", "Glossary"),
    (r"^CONTENTS$", "Contents"),
]

# Lines that are just page numbers from the original book
PAGE_NUM_RE = re.compile(
    r"^\s*\(?\s*[ivxlcdm]+\s*\)?\s*$"     # Roman numerals like (viii)
    r"|^\s*\(\s*[\"'\u2018\u2019\u201c\u201d ]*\d+\s*\)\s*$"  # Arabic in parens, with OCR quotes
    r"|^\s*\(\s*l[oO0]\s*\)\s*$"          # OCR mangled like (lo), (lO)
    r"|^\s*\(\s*[iIlL][iIlL1-9][0-9jJ]*\s*\)\s*$"  # OCR-mangled like (IIJ), (ii6)
    , re.IGNORECASE
)

# Standalone numbers/letters that are page artifacts (not content)
STANDALONE_NUM_RE = re.compile(
    r"^\s*\d{1,3}\s*$"     # Just a number like 1, 10, 28
    r"|^\s*[A-Za-z]\s*$"   # Single letter artifact (upper or lower)
    r"|^\s*OR\s*$"          # Standalone "OR" between valley headers
)

# Sub-section headers: ALL CAPS lines that are story/speech titles
# Must be at least 3 words and ALL CAPS (with possible OCR artifacts)
SUBSECTION_CAPS_RE = re.compile(r"^[A-Z][A-Z\s\',\-\.\^\\/:;]+$")

# Valley headers that span two lines
VALLEY_RE = re.compile(r"^THE\s+(FIRST|SECOND|THIRD|FOURTH|FIFTH|SIXTH|SEVENTH)\s+VALLEY$")


# ---------------------------------------------------------------------------
# 2. Helper functions
# ---------------------------------------------------------------------------

def is_page_number(line: str) -> bool:
    """Return True if the line is a page number artifact."""
    stripped = line.strip()
    if not stripped:
        return False
    if PAGE_NUM_RE.match(stripped):
        return True
    if STANDALONE_NUM_RE.match(stripped):
        return True
    # Catch things like "i8" which are OCR'd page numbers
    if re.match(r"^[il]\d{1,2}$", stripped):
        return True
    # Catch page numbers with OCR artifacts: (^ 7 ), ( 1 ^ 7 ), (" 5 ), (3o), ( 4 °), etc.
    # Strip OCR noise then check if what's left is digits in parens
    cleaned = re.sub(r"[\^\"'\s\u2018\u2019\u201c\u201d°oOMl]", "", stripped)
    cleaned = cleaned.replace("o", "0").replace("O", "0")
    if re.match(r"^\(\d{1,3}\)$", cleaned):
        return True
    # Also catch very short paren expressions that look like mangled page numbers
    if re.match(r"^\(\s*.{1,6}\s*\)$", stripped) and len(stripped) <= 12:
        return True
    return False


def is_main_section(line: str) -> str | None:
    """If line matches a main section header, return its clean title."""
    stripped = line.strip()
    for pattern, title in MAIN_SECTIONS:
        if re.match(pattern, stripped, re.IGNORECASE):
            return title
    return None


def is_subsection_header(line: str) -> bool:
    """Return True if line looks like a sub-section header (ALL CAPS title)."""
    stripped = line.strip()
    if len(stripped) < 5:
        return False
    # Must have at least 2 words (but allow "THE OWL" etc.)
    words = stripped.split()
    if len(words) < 2:
        return False
    # Check if it's mostly uppercase letters (allow OCR errors like lowercase l for I)
    alpha_chars = [c for c in stripped if c.isalpha()]
    if not alpha_chars:
        return False
    upper_ratio = sum(1 for c in alpha_chars if c.isupper()) / len(alpha_chars)
    if upper_ratio < 0.80:
        return False
    # Additional check: must match the caps pattern (relaxed to allow some OCR)
    if SUBSECTION_CAPS_RE.match(stripped):
        return True
    # Also match lines that are mostly caps with minor OCR issues
    if upper_ratio >= 0.85 and len(words) >= 2:
        return True
    return False


def clean_ocr_artifacts(text: str) -> str:
    """Fix common OCR artifacts in the text."""
    # Fix caret insertions like "Attar s" -> "Attar's"
    text = text.replace("Attar s ", "Attar's ")

    # Fix \X -> W (common OCR error)
    text = re.sub(r"\\X", "W", text)
    # Fix \^ -> W
    text = re.sub(r"\\\^", "W", text)

    # Fix standalone ^ that appears mid-word or as quote marks
    # e.g., "said: ^No" -> "said: 'No"
    text = re.sub(r"\^", "'", text)

    # Fix "/ have" -> "I have" (common OCR l/I confusion)
    text = re.sub(r"(?<!\w)/ have", "I have", text)
    text = re.sub(r"(?<!\w)/ am", "I am", text)
    text = re.sub(r"(?<!\w)/ can", "I can", text)
    text = re.sub(r"(?<!\w)/ do", "I do", text)
    text = re.sub(r"(?<!\w)/ know", "I know", text)
    text = re.sub(r"(?<!\w)/ shall", "I shall", text)
    text = re.sub(r"(?<!\w)/ was", "I was", text)
    text = re.sub(r"(?<!\w)/ will", "I will", text)

    # Fix decorative initial capitals that OCR mangled
    # "RAISE to the Holy Creator" -> "Praise to the Holy Creator"
    text = re.sub(r"^RAISE to the Holy Creator", "Praise to the Holy Creator", text)
    # "JL creatures" is the tail of the decorative P
    text = re.sub(r"JL creatures\.", "creatures.", text)

    # Fix double spaces
    text = re.sub(r"  +", " ", text)

    # Fix common broken words from line wrapping in OCR
    # e.g., "senti-\nmental" - these get joined when paragraphs are merged

    return text


def titlecase_header(text: str) -> str:
    """Convert ALL CAPS header to Title Case, preserving certain words."""
    small_words = {"a", "an", "the", "and", "but", "or", "for", "nor",
                   "of", "in", "on", "at", "to", "by", "is", "with"}
    words = text.strip().split()
    result = []
    for i, word in enumerate(words):
        lower = word.lower()
        if i == 0 or lower not in small_words:
            result.append(word.capitalize())
        else:
            result.append(lower)
    return " ".join(result)


# ---------------------------------------------------------------------------
# 3. Main conversion logic
# ---------------------------------------------------------------------------

def convert(input_path: Path, output_path: Path) -> None:
    raw = input_path.read_text(encoding="utf-8")
    lines = raw.splitlines()

    # --- Phase 1: Extract front matter (title page up to CONTENTS) ---
    front_matter_end = 0
    for i, line in enumerate(lines):
        if line.strip() == "CONTENTS":
            front_matter_end = i
            break

    # Build front matter metadata
    md_lines: list[str] = []
    md_lines.append("# The Conference of the Birds\n")
    md_lines.append("*Mantiq Uttair* by Farid ud-Din Attar\n")
    md_lines.append("Rendered into English from the literal and complete "
                     "French translation of Garcin de Tassy by **C.S. Nott**\n")
    md_lines.append("First published by The Janus Press, 1954. "
                     "First Shambala edition, July 1971.\n")
    md_lines.append("---\n")

    # --- Phase 2: Skip to after CONTENTS, process the rest ---
    # Find where actual content begins (after the TOC)
    content_start = front_matter_end
    for i in range(front_matter_end, min(front_matter_end + 20, len(lines))):
        if lines[i].strip().startswith("Glossary") or lines[i].strip().startswith("A note"):
            content_start = i + 1
    # Skip past any remaining blank lines
    while content_start < len(lines) and not lines[content_start].strip():
        content_start += 1

    # --- Phase 3: Process content lines ---
    i = content_start
    current_paragraph: list[str] = []
    in_glossary = False
    at_paragraph_start = True  # Track if we're at the start of a new paragraph

    def flush_paragraph():
        """Join accumulated paragraph lines and emit as markdown."""
        nonlocal current_paragraph
        if not current_paragraph:
            return
        text = " ".join(current_paragraph)
        text = clean_ocr_artifacts(text)
        # Fix hyphenated line breaks: "senti- mental" -> "sentimental"
        text = re.sub(r"(\w)- (\w)", r"\1\2", text)
        md_lines.append(text + "\n")
        current_paragraph = []

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        # Skip empty lines (they mark paragraph boundaries)
        if not stripped:
            flush_paragraph()
            at_paragraph_start = True
            i += 1
            continue

        # Skip page numbers (don't reset paragraph start flag)
        if is_page_number(stripped):
            i += 1
            continue

        # Check for main section header
        section_title = is_main_section(stripped)
        if section_title:
            flush_paragraph()
            if section_title == "Glossary":
                in_glossary = True
            md_lines.append(f"\n## {section_title}\n")
            i += 1
            continue

        # Check for valley headers (often span two lines, sometimes with "OR" between)
        if VALLEY_RE.match(stripped):
            flush_paragraph()
            valley_title = titlecase_header(stripped)
            j = i + 1
            # Skip blank lines and "OR" lines
            while j < len(lines) and (not lines[j].strip() or lines[j].strip() == "OR"):
                j += 1
            if j < len(lines) and is_subsection_header(lines[j].strip()):
                # Merge: "THE SIXTH VALLEY" + "THE VALLEY OF ASTONISHMENT..."
                valley_title = titlecase_header(stripped + " — " + lines[j].strip())
                i = j + 1
            else:
                i += 1
            md_lines.append(f"\n### {valley_title}\n")
            continue

        # Check for sub-section headers
        if is_subsection_header(stripped):
            flush_paragraph()
            # Check if next non-empty line is also all caps (multi-line header)
            j = i + 1
            while j < len(lines) and not lines[j].strip():
                j += 1
            full_header = stripped
            if j < len(lines) and is_subsection_header(lines[j].strip()):
                full_header = stripped + " " + lines[j].strip()
                i = j + 1
            else:
                i += 1
            title = titlecase_header(full_header)
            md_lines.append(f"\n### {title}\n")
            continue

        # Check for numbered section markers like "QUESTION OF THE TWELFTH BIRD"
        # Already handled by subsection detection above

        # In glossary, entries start with a term followed by colon
        # Only detect at paragraph boundaries to avoid false matches on continuation lines
        if in_glossary and at_paragraph_start and re.match(r"^[A-Za-z][A-Za-z\s\'\.\u2018\u2019]+:", stripped):
            flush_paragraph()
            match = re.match(r"^([A-Za-z][A-Za-z\s\'\.\u2018\u2019]+?):\s*(.*)", stripped)
            if match:
                term = match.group(1).strip().title()
                definition = match.group(2)
                current_paragraph.append(f"**{term}:** {definition}")
                at_paragraph_start = False
                i += 1
                continue

        # Regular content line - accumulate into paragraph
        at_paragraph_start = False
        current_paragraph.append(stripped)
        i += 1

    # Flush any remaining paragraph
    flush_paragraph()

    # --- Phase 4: Clean up and write output ---
    output = "\n".join(md_lines)

    # Fix the opening of the Invocation - decorative initial P was split across lines
    output = output.replace(
        "Praise to the Holy Creator, who has placed his throne\n\n"
        "upon the waters, and who has made all terrestrial\n\n"
        "creatures. To the Heavens",
        "Praise to the Holy Creator, who has placed his throne "
        "upon the waters, and who has made all terrestrial "
        "creatures. To the Heavens"
    )

    # Clean up excessive blank lines
    output = re.sub(r"\n{4,}", "\n\n\n", output)

    # Ensure file ends with single newline
    output = output.rstrip() + "\n"

    output_path.write_text(output, encoding="utf-8")
    print(f"Converted: {input_path}")
    print(f"Output:    {output_path}")
    print(f"Lines:     {len(output.splitlines())}")


# ---------------------------------------------------------------------------
# 4. Entry point
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    if len(sys.argv) > 1:
        inp = Path(sys.argv[1])
    else:
        inp = INPUT_FILE

    if len(sys.argv) > 2:
        out = Path(sys.argv[2])
    else:
        out = OUTPUT_FILE

    if not inp.exists():
        print(f"Error: Input file not found: {inp}", file=sys.stderr)
        sys.exit(1)

    convert(inp, out)
