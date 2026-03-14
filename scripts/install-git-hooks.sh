#!/bin/sh
set -e
HOOKS_DIR=".githooks"
DEST=".git/hooks"

if [ ! -d "$DEST" ]; then
  echo "Error: .git/hooks not found. Are you in a git repository?"
  exit 1
fi

cp "$HOOKS_DIR/pre-push" "$DEST/pre-push"
chmod +x "$DEST/pre-push"

echo "Installed pre-push hook to $DEST/pre-push"
