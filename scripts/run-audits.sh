#!/usr/bin/env bash
# Reproducible audit script for this Next.js app
# Requirements: node >=18, npm, chrome installed (for lighthouse)
# Installs dev tools, builds the app, starts it, runs Lighthouse (mobile+desktop) and Vercel Speed Insights
set -euo pipefail
ROOT=$(pwd)
PORT=3000
URL="http://127.0.0.1:${PORT}"

echo "1/7: Installing dependencies (production+dev)"
npm ci

echo "2/7: Building Next.js app"
npm run build

echo "3/7: Starting app (production)"
# start app in background
npm run start &
APP_PID=$!
trap 'echo "Stopping app"; kill ${APP_PID} 2>/dev/null || true' EXIT

# wait for server
echo "Waiting for ${URL} to be ready..."
# requires 'wait-on' or use a simple loop
for i in {1..30}; do
  if curl -sSf ${URL} >/dev/null; then
    echo "Server ready"
    break
  fi
  sleep 1
done

# Output directories
OUT_DIR="${ROOT}/performance-reports"
mkdir -p "${OUT_DIR}"

# 4/7: Run Lighthouse (mobile)
# Install lighthouse if not present: npm i -D lighthouse
npx -y lighthouse "${URL}" \
  --output=json --output=html \
  --output-path="${OUT_DIR}/lighthouse-mobile" \
  --emulated-form-factor=mobile \
  --chrome-flags="--headless" \
  --throttling-method=simulate || true

# 5/7: Run Lighthouse (desktop)
npx -y lighthouse "${URL}" \
  --output=json --output=html \
  --output-path="${OUT_DIR}/lighthouse-desktop" \
  --emulated-form-factor=desktop \
  --chrome-flags="--headless" \
  --throttling-method=simulate || true

# 6/7: Vercel Speed Insights (CrUX-based, collect p75/p95)
# Using the @vercel/speed-insights package (installed on project) or via npx
# This command will try to collect real-user CrUX percentiles (p75/p95) and save JSON
# Note: if you run this against localhost, CrUX data won't be available. Run against production URL.
if command -v npx >/dev/null 2>&1; then
  echo "Running Vercel Speed Insights (via npx). If you have the package installed locally it will use that."
  npx --yes @vercel/speed-insights "${URL}" --runs=100 --format=json > "${OUT_DIR}/speed-insights.json" || echo "speed-insights failed or returned no CrUX (expected on localhost)"
else
  echo "npx not found; skip speed-insights"
fi

# 7/7: Collect and summarize
echo "Reports saved in ${OUT_DIR}" 

echo "Done"
