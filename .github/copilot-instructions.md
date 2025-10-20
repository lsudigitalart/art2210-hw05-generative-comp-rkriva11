<!--
This file is intended to help AI coding agents (Copilot, GPT-based assistants, etc.) become productive quickly in this repository.

Notes/assumptions: the repository currently has no source files or typical project manifests. The guidance below is written to be conservative and discoverable-only: it references files and patterns the agent should search for before making changes, and it records reasonable assumptions to confirm with the human owner.
-->

# Copilot / AI agent instructions (short & actionable)

Summary
- The repo appears to be an assignment/workshop project for a generative composition (course: art2210). At the time of writing the repository tree is empty. Before making changes, search for common project files (`package.json`, `pyproject.toml`, `index.html`, `src/`, `sketch.js`, `README.md`, `.vscode/`, and `assets/`).

What to do first (discovery checklist)
- Run a repository-wide search for these filenames and patterns: `package.json`, `requirements.txt`, `pyproject.toml`, `index.html`, `sketch.js`, `p5.js`, `src/`, `lib/`, `README.md`, and any `.html`/`.js` files under the repo root.
- If any of the above exist, read them fully before editing. Use them to determine language (JS/TS/Python), build tooling, and where runnable sketches or web pages live.
- If the repo is empty (no manifests), create minimal scaffolding only after asking the owner or following assignment instructions.

Project-specific patterns you'll likely encounter
- Course assignments frequently contain a single web sketch (p5.js or plain JS) or a small Python script. Typical entry points: `index.html`, `sketch.js`, `main.py`.
- Assets (images, fonts) live in an `assets/` or `static/` folder; reference them with relative paths in HTML or import statements in JS.

Editing rules (be conservative)
- Never add large dependencies without confirming the language and build system. If you must add dev tooling, prefer minimal changes (e.g., add `package.json` with a single `start` script) and document why.
- Prefer creating new files under `src/` or `assets/` rather than modifying non-existent or unknown files at the repo root.
- If the user asks for a runnable demo and the repo is empty, create a minimal, self-contained `index.html` + `sketch.js` (using p5.js CDN) and a short `README.md` explaining how to run (open `index.html` in a browser).

Examples from this repo (what the agent should reference/produce)
- If producing a minimal demo: create `index.html` (loads p5 from CDN), `sketch.js` (simple generative composition), and `README.md` (how to open locally). Keep everything relative and self-contained.
- If the repo later contains a `package.json`, prefer adding `npm run start` (e.g., `live-server` or `vite`) only after confirming via the manifest.

Pull request / commit guidance
- Use small, focused commits. If creating starter files, include a concise commit message like `chore: add minimal p5 demo and README`.
- When changing or adding code, include a short test or manual verification steps in the PR description (e.g., "open index.html and confirm the sketch animates").

When to ask the user
- If there is ANY uncertainty about language, build system, or assignment constraints, ask the repo owner rather than guessing.
- Ask before introducing networked calls, external APIs, or large libraries (>5MB) and before creating or modifying CI workflows.

Contact points and next steps for humans
- If you (human) want a sample sketch scaffolded, tell the agent which runtime you prefer (plain HTML+p5, Node/Vite, or Python/processing). The agent will create a minimal runnable example and update this file with references.

-- End of file --
