#!/usr/bin/env bash
# Renders a role-analysis Markdown document into a styled PDF (default) or DOCX.
# The Markdown H1 heading is the single visible title; no duplicate title metadata is added.
#
# Usage:
#   build_document.sh <input.md> "<Page Title>" <output_basename> [pdf|docx]
#
# Requires: pandoc, wkhtmltopdf (for pdf output).

set -euo pipefail

INPUT_MD="$1"
TITLE="$2"
OUT_BASENAME="$3"
FORMAT="${4:-pdf}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STYLE_CSS="$SCRIPT_DIR/../assets/style.css"
OUT_DIR="$(dirname "$INPUT_MD")"

if [ "$FORMAT" = "docx" ]; then
  pandoc "$INPUT_MD" -s -o "$OUT_DIR/${OUT_BASENAME}.docx"
  echo "Wrote $OUT_DIR/${OUT_BASENAME}.docx"
elif [ "$FORMAT" = "pdf" ]; then
  TMP_HTML="$OUT_DIR/.tmp-render.html"
  pandoc "$INPUT_MD" -s -o "$TMP_HTML" --metadata pagetitle="$TITLE" -c "$STYLE_CSS"
  wkhtmltopdf --enable-local-file-access -q "$TMP_HTML" "$OUT_DIR/${OUT_BASENAME}.pdf"
  rm -f "$TMP_HTML"
  echo "Wrote $OUT_DIR/${OUT_BASENAME}.pdf"
else
  echo "Unknown format: $FORMAT (expected pdf or docx)" >&2
  exit 1
fi
