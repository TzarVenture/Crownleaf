# CLAUDE.md — CrownLeaf working rules

Read `AGENTS.md` in this folder for the project's architecture, design and Git rules. This file covers how to work efficiently and keep token usage low.

## Sessions
- One task per session. Start a new session for each feature, chapter or bug.
- Do not resume a session that is more than a day old. Start fresh and paste a short summary of the state.
- Run `/compact` when a session gets long, and `/clear` when switching topics.
- Do not run `/loop` or polling jobs unless asked.

## Reading files
- Read each source file once per task. Keep the important details in mind instead of re-reading the file.
- Use `Grep` or line ranges (`offset`/`limit`) for large files. Do not read whole files when a section is enough.
- Do not re-read `app/globals.css`, `lib/occasions.js` or other large shared files unless they were changed.

## Images and screenshots
- Do not re-open old screenshots. Check the newest one only.
- Use a small viewport or a cropped image when checking layout. Use one full-size check at the end.
- Stop screenshot loops after two or three attempts. Report what is left instead of repeating.
- Keep verification screenshots in one scratch folder and delete them when the task is done.

## Command output
- Limit long output: use `head`, `tail`, `--max-warnings`, or filter with `grep`.
- Do not print full build logs. Print only errors and the final result.

## Builds and tests
- Use the one-worker build from the project memory notes (`CIRCLE_NODE_TOTAL=2`, then `node node_modules/next/dist/bin/next build`). This PC runs out of memory otherwise.
- The dev server runs on port 3000. Do not delete `.next`.
- Stop only the processes started in the current session.

## Summary before finishing
- At the end of a task, write a 5–10 line summary: what changed, which files, what is still open. The next session starts from that summary.
