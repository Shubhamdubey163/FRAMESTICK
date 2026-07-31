#!/bin/bash
# Live share script — run from poster-ecom folder
# Usage: ./share-live.sh

set -e
cd "$(dirname "$0")"

echo "🔨 Building..."
npm run build --silent

echo "🚀 Starting server on port 4200..."
lsof -ti:4200 | xargs kill -9 2>/dev/null || true
npx --yes serve dist/poster-ecom/browser -l 4200 -s &
SERVER_PID=$!
sleep 2

echo "🌐 Creating public tunnel..."
echo ""
npx --yes cloudflared tunnel --url http://localhost:4200

# cleanup on exit
kill $SERVER_PID 2>/dev/null || true
