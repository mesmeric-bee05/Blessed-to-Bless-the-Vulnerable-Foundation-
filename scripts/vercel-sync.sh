#!/usr/bin/env bash
# Bootstrap for a deployment created from a repository that does not yet carry
# the updated site source or its photographs.
#
# The reviewed source is published as a patch by the canonical deployment, and
# the photographs (including the 480/640/960 responsive variants) are copied
# from the same origin, so the built site serves every image from its own
# domain.
#
# The patch step is idempotent rather than gated on a hand-written marker:
#   * it applies when the patch applies cleanly to this checkout,
#   * it skips when the same patch is already present (reverse-apply check),
#   * it fails the build when neither is true, because that means the repository
#     and the published patch have diverged and shipping either one alone would
#     publish a half-updated site.
#
# The image list comes from /media-manifest.json on the same origin, generated
# from public/photos at build time. It used to be a hand-written list, which
# broke the build the moment a photograph was replaced: the script asked for a
# file the canonical site no longer serves and curl -f aborted the install.
#
# Remove this script and the installCommand in vercel.json once the files are
# committed to this repository.
set -euo pipefail

ORIGIN="${BBVF_SYNC_ORIGIN:-https://bbvf-website-z2zbp7.freebuff.site}"
PATCH_URL="$ORIGIN/bbvf-sync.patch"
MANIFEST_URL="$ORIGIN/media-manifest.json"

echo "[vercel-sync] origin: $ORIGIN"

# --- 1. Source -------------------------------------------------------------
echo "[vercel-sync] fetching the published source patch"
curl -fsSL --retry 3 --retry-connrefused --max-time 180 -o /tmp/bbvf-sync.patch "$PATCH_URL"

if git apply --check --whitespace=nowarn /tmp/bbvf-sync.patch 2>/dev/null; then
  echo "[vercel-sync] applying the reviewed site source"
  git apply --whitespace=nowarn /tmp/bbvf-sync.patch
elif git apply --check --reverse --whitespace=nowarn /tmp/bbvf-sync.patch 2>/dev/null; then
  echo "[vercel-sync] site source is already at the published revision"
else
  echo "[vercel-sync] ERROR: the published patch does not apply to this commit." >&2
  echo "[vercel-sync] The repository has diverged from the reviewed source." >&2
  git apply --check --whitespace=nowarn --verbose /tmp/bbvf-sync.patch >&2 || true
  exit 1
fi

# --- 2. Photography -------------------------------------------------------
mkdir -p public/photos
echo "[vercel-sync] fetching the media manifest"
curl -fsSL --retry 3 --retry-connrefused --max-time 60 -o /tmp/media-manifest.json "$MANIFEST_URL"

missing=0
fetched=0
while IFS= read -r entry; do
  [ -n "$entry" ] || continue
  dest="public/$entry"
  [ -s "$dest" ] && continue
  mkdir -p "$(dirname "$dest")"
  if curl -fsSL --retry 3 --retry-connrefused --max-time 120 -o "$dest" "$ORIGIN/$entry"; then
    fetched=$((fetched + 1))
  else
    echo "[vercel-sync] ERROR: could not fetch $entry" >&2
    missing=$((missing + 1))
  fi
done < <(node -e 'const m=require("/tmp/media-manifest.json"); if(!Array.isArray(m.files)) process.exit(2); console.log(m.files.join("\n"))')

if [ "$missing" -gt 0 ]; then
  echo "[vercel-sync] ERROR: $missing file(s) missing after sync; refusing to build a site with broken images." >&2
  exit 1
fi

echo "[vercel-sync] ready ($fetched file(s) downloaded)"
