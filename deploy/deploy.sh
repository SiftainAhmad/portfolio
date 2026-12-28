#!/usr/bin/env bash
# Builds the site here and puts it on the server: npm run deploy
# The server only stores finished files, so nothing is built or restarted there.
set -euo pipefail
cd "$(dirname "$0")/.."
host=${DEPLOY_HOST:-auction} # a name from ~/.ssh/config

npm run check
npm run build
# Upload next to the live copy, then swap, so visitors never see half an upload. dist.old is the rollback.
tar -czf - dist | ssh "$host" '
  set -e
  mkdir -p ~/portfolio/upload && cd ~/portfolio
  rm -rf upload/dist && tar -xzf - -C upload
  rm -rf dist.old
  if [ -d dist ]; then mv dist dist.old; fi
  mv upload/dist dist'
echo "Uploaded. If deploy/portfolio.caddy changed, copy it over and reload Caddy (see README)."
