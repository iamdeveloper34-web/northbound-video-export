#!/bin/bash
# One-time setup inside the Codespace
set -e
cd "$(dirname "$0")"
# the Codespace image ships a yarn apt source with an expired key; drop it so apt works
sudo rm -f /etc/apt/sources.list.d/yarn.list /etc/apt/sources.list.d/yarn*.list
if ! command -v ffmpeg >/dev/null; then
  sudo apt-get update -qq || true
  sudo apt-get install -y -qq ffmpeg > /dev/null
fi
echo "ffmpeg: $(ffmpeg -version | head -1)"
npm install --silent
npm install --silent --no-save playwright@1.49.1
npx playwright install --with-deps chromium > /dev/null
pip install -q numpy scipy
sudo mkdir -p /home/claude && sudo ln -sfn "$PWD" /home/claude/vid
echo "SETUP DONE"
