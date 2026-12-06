#!/usr/bin/env bash
# Publishes ./public to the gh-pages branch of srod24/prospect-demo (GitHub Pages, static, $0).
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
cp -r public/. "$tmp/"
touch "$tmp/.nojekyll"
cd "$tmp"
git init -q -b gh-pages
git add -A
git -c user.name="Sean Rodriguez" -c user.email="srod24@users.noreply.github.com" commit -q -m "Publish prospect demos"
git remote add origin https://github.com/srod24/prospect-demo.git
git push -q -f origin gh-pages
echo "published"
