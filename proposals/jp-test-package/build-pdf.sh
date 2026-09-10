#!/usr/bin/env bash
# 日文版 index.html と 中国語版 index.zh-TW.html を A4 PDF に出力。
# 価格・条件は config.js を編集してからこのスクリプトを実行。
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

render() {
  "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --no-pdf-header-footer --run-all-compositor-stages-before-draw --virtual-time-budget=3000 \
    --print-to-pdf="$2" "file://$(pwd)/$1" >/dev/null 2>&1
  echo "PDF 出力: $(pwd)/$2"
}

render index.html       taiwan-test-sales-package_ja.pdf
render index.zh-TW.html taiwan-test-sales-package_zh-TW.pdf
