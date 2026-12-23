#!/bin/bash
# WORI website: collects the newest build from GitHub (branch "hosting") and copies it into the website folder.
# Installed on WORI's cPanel as ~/wori-deploy/pull.sh and run every 2 minutes by cPanel -> Cron Jobs.
# It only READS a public branch: nothing stored on GitHub can log in to this server.
# This copy in the repository is for reference; the server runs its own copy (never code taken from GitHub).
set -euo pipefail
HOME_DIR="/home/wadikajaorganiza"
BASE="$HOME_DIR/wori-deploy"; SRC="$BASE/build"; LOG="$BASE/deploy.log"
exec 9>"$BASE/.lock"; flock -n 9 || exit 0
if [ ! -d "$SRC/.git" ]; then git clone -q --depth 1 --branch hosting https://github.com/jacquesmofa/WORI.git "$SRC"; fi
cd "$SRC"
git fetch -q --depth 1 origin hosting
NEW=$(git rev-parse FETCH_HEAD)
[ "$NEW" = "$(cat "$BASE/deployed" 2>/dev/null || true)" ] && exit 0
git reset -q --hard FETCH_HEAD
git clean -qfdx
TARGET=$(tr -dc 'a-z' < target.txt)
case "$TARGET" in
  preview) DEST="$HOME_DIR/public_html/preview" ;;
  live)
    DEST="$HOME_DIR/public_html"
    # Safety: never copy over WordPress. It must be moved to ~/wordpress-archive first.
    if [ -e "$DEST/wp-config.php" ]; then echo "$(date -u +%FT%TZ) refused: WordPress is still in public_html" >> "$LOG"; exit 1; fi ;;
  *) echo "$(date -u +%FT%TZ) refused: unknown target '$TARGET'" >> "$LOG"; exit 1 ;;
esac
[ -f "$SRC/site/index.html" ] || { echo "$(date -u +%FT%TZ) refused: build has no index.html" >> "$LOG"; exit 1; }
mkdir -p "$DEST"
# --delete removes pages that no longer exist; the host's own folders are protected.
rsync -a --delete --filter='P .well-known/' --filter='P cgi-bin/' --filter='P .user.ini' --filter='P php.ini' --filter='P error_log' "$SRC/site/" "$DEST/"
echo "$NEW" > "$BASE/deployed"
echo "$(date -u +%FT%TZ) $TARGET $(cat "$SRC/site/build.txt")" >> "$LOG"
