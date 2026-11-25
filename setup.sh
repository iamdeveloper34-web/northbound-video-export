#!/bin/bash
# One-time setup inside the Codespace
set -e
cd "$(dirname "$0")"
sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg > /dev/null
npm install --silent
npm install --silent --no-save playwright@1.49.1
npx playwright install --with-deps chromium > /dev/null
pip install -q numpy scipy
sudo mkdir -p /home/claude && sudo ln -sfn "$PWD" /home/claude/vid
echo "SETUP DONE"
