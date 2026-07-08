#!/bin/zsh
set -e

cd "$(dirname "$0")"

echo "Starting AI MOOC demo..."
echo "Project folder: $(pwd)"

if ! command -v pnpm >/dev/null 2>&1; then
  if command -v corepack >/dev/null 2>&1; then
    corepack enable
    corepack prepare pnpm@10.28.0 --activate
  else
    echo "pnpm is not installed. Please install Node.js 20+ first, then run this file again."
    exit 1
  fi
fi

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies. This may take a few minutes the first time..."
  pnpm install
fi

echo ""
echo "When the server says Ready, open:"
echo "  http://localhost:3000/classroom/UgQWJq0Pn9"
echo ""

pnpm dev
