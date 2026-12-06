#!/bin/sh
# Builds site/ on a Linux machine that has Node.js but not Tectonic. Cloudflare Pages runs
# this on every push and serves the result (main at cv.plhery.com); GitHub Actions runs it
# as a check.
set -eu

TECTONIC_VERSION=0.17.0
TECTONIC_SHA256=8533d07f9ccbd7a65824b9e0459041bca34af1eb33daba48f59215593753a3b7

cd "$(dirname "$0")/.."

if ! command -v tectonic >/dev/null 2>&1; then
  tools="$PWD/dist/tools"
  mkdir -p "$tools"
  curl -fsSL --retry 3 -o "$tools/tectonic.tar.gz" \
    "https://github.com/tectonic-typesetting/tectonic/releases/download/tectonic%40$TECTONIC_VERSION/tectonic-$TECTONIC_VERSION-x86_64-unknown-linux-musl.tar.gz"
  echo "$TECTONIC_SHA256  $tools/tectonic.tar.gz" | sha256sum --check
  tar -xzf "$tools/tectonic.tar.gz" -C "$tools"
  PATH="$tools:$PATH"
  export PATH
fi

# MuPDF, which draws the link preview card from the PDF.
npm ci --no-audit --no-fund

# Tectonic downloads the LaTeX packages and fonts it needs on its first run, and keeps them here.
export TECTONIC_CACHE_DIR="${TECTONIC_CACHE_DIR:-$HOME/.cache/tectonic}"

node build.mjs site
