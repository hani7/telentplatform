#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

PYTHON="${PYTHON:-python3}"

# =========================================
# FOOTOP — Production Setup Script (cPanel)
# Run once after uploading to hosting
# =========================================

echo "==> Installing dependencies..."
"$PYTHON" -m pip install -r "$SCRIPT_DIR/requirements.txt"

echo "==> Applying migrations..."
"$PYTHON" "$SCRIPT_DIR/manage.py" migrate --noinput

echo "==> Collecting static files..."
"$PYTHON" "$SCRIPT_DIR/manage.py" collectstatic --noinput --clear

echo "==> Done! Restart your app from cPanel Python App manager."
