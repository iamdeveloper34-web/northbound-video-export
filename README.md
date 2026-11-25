# Northbound render

## Automatic (cloud, no PC needed)
Claude pushes `jobs/render.json` and GitHub Actions renders the video in 6 parallel parts.
The finished MP4 appears under **Releases**. Nothing to do on your side.

## Manual (Codespace, optional)
1. **Code → Codespaces → Create codespace on main**
2. In the terminal: `git pull` then `bash render.sh`
3. Stop the Codespace when done.
