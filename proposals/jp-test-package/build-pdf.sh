#!/usr/bin/env bash
# index.html → PDF（A4）。価格・条件を index.html の CONFIG で直してからこのスクリプトを実行。
# 必要なもの：Chrome / Chromium（環境変数 CHROME で実行ファイルを指定可）
set -euo pipefail
cd "$(dirname "$0")"

CHROME="${CHROME:-}"
if [ -z "$CHROME" ]; then
  for c in /opt/pw-browsers/chromium-*/chrome-linux/chrome google-chrome chromium chromium-browser \
           "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
           "/c/Program Files/Google/Chrome/Application/chrome.exe"; do
    if command -v "$c" >/dev/null 2>&1 || [ -x "$c" ]; then CHROME="$c"; break; fi
  done
fi
[ -n "$CHROME" ] || { echo "Chrome/Chromium が見つかりません。CHROME=/path/to/chrome を指定してください。" >&2; exit 1; }

OUT="${1:-taiwan-test-sales-package_ja.pdf}"
"$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
  --no-pdf-header-footer --run-all-compositor-stages-before-draw --virtual-time-budget=3000 \
  --print-to-pdf="$OUT" "file://$(pwd)/index.html" >/dev/null 2>&1
echo "PDF 出力: $(pwd)/$OUT"
