#!/usr/bin/env bash
# Compile a .tex file to PDF, leaving NO .aux/.log/.out files behind.
# Compiles into a temp dir, then moves only the .pdf into the output dir.
#
# Usage: scripts/build-pdf.sh <input.tex> <output-dir>

set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "Usage: $0 <input.tex> <output-dir>" >&2
  exit 1
fi

INPUT="$1"
OUTDIR="$2"

if [[ ! -f "$INPUT" ]]; then
  echo "Error: input file not found: $INPUT" >&2
  exit 1
fi

mkdir -p "$OUTDIR"

export PATH="/Library/TeX/texbin:$PATH"

TMPDIR=$(mktemp -d)
trap 'rm -rf "$TMPDIR"' EXIT

if ! pdflatex -interaction=nonstopmode -output-directory="$TMPDIR" "$INPUT" > "$TMPDIR/pdflatex.stdout" 2>&1; then
  echo "pdflatex failed. Last 25 lines:" >&2
  tail -25 "$TMPDIR/pdflatex.stdout" >&2
  exit 1
fi

BASENAME=$(basename "$INPUT" .tex)
PDF="$TMPDIR/${BASENAME}.pdf"

if [[ ! -f "$PDF" ]]; then
  echo "Error: pdflatex did not produce a PDF" >&2
  exit 1
fi

mv "$PDF" "$OUTDIR/"
PAGES=$(mdls -name kMDItemNumberOfPages -raw "$OUTDIR/${BASENAME}.pdf" 2>/dev/null || echo "?")
echo "Built: $OUTDIR/${BASENAME}.pdf ($PAGES page(s))"
