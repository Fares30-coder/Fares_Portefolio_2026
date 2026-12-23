#!/bin/sh
# Génère client/public/cv.pdf et cv-en.pdf avec le Chromium de Playwright (npx playwright install chromium).
set -e
cd "$(dirname "$0")"
C=$(ls ~/Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell | tail -1)
pdf() { "$C" --allow-file-access-from-files --no-pdf-header-footer --print-to-pdf="$PWD/../client/public/$2" "file://$PWD/$1" 2>/dev/null; }
pdf fr.html cv.pdf
pdf en.html cv-en.pdf
