# GoFinn | Planner

The single backlog for this repository. Claude and Codex work from this file; the rules are in [AGENTS.md](AGENTS.md).

This repo is public and published by GitHub Pages, so this file is public too. Keep it to fictional, review-safe content. Studio-level decisions live in Finn Studio's private planner and are referred to here by ID only (for example FS-01).

**How it works:** only Alex moves a task to `todo`. An agent claims the first `todo` task by opening a draft PR, the other agent reviews it, and the author merges once it is approved and checks pass. Merging the PR marks the task `done` on `main`. Because merging publishes the site, a change to a served page or asset also waits for Alex's final check. Statuses: `proposed`, `todo`, `claimed`, `in-review`, `changes-requested`, `blocked`, `done`.

## Queue

### GF-01 · Adopt the shared Claude and Codex planner workflow
- Status: done
- Owner: claude
- Reviewer: codex
- PR: [#1](https://github.com/bakebread/gofinn/pull/1)
- Depends on: -
- Acceptance criteria:
  - [x] `PLANNER.md`, `AGENTS.md` and `CLAUDE.md` describe the claim, branch, PR, review and trailer rules
  - [x] PR template, CODEOWNERS and a read-only planner check are added
  - [x] No site page, asset or style is changed
  - [x] Codex has reviewed this PR and its findings are resolved
- Notes: Codex reviewed over four rounds. All findings were fixed, and the last review at 644c336 found no major issues.

### GF-02 · Build the production GoFinn homepage
- Status: blocked
- Owner: unassigned
- Reviewer: -
- PR: -
- Depends on: FS-01
- Acceptance criteria:
  - [ ] Built from the direction Alex approves in FS-01, in the locked On Air identity
  - [ ] Primary action "See what Finn can do" works with reduced motion on, video off and WebGL unavailable
  - [ ] Checked at 375, 768 and 1440 px, by keyboard, with contrast measured on the render
- Notes: Blocked until Alex approves the homepage story, service order and action destination.

### GF-03 · Industry and café previews: choice-speed fixes
- Status: todo
- Owner: codex
- Reviewer: claude
- PR: -
- Depends on: FS-06
- Acceptance criteria:
  - [ ] Fix only the issues the FS-06 check records, each with before and after evidence at 375, 768 and 1440 px
  - [ ] Demos still collect no enquiries, bookings or orders
  - [ ] The PR carries the `needs-alex` label after approval, because merging publishes the site
- Notes: Assigned to Codex on 2 Dec 2026 when Alex asked to split the backlog. Starts once Claude's FS-06 check (in the private handoff planner) records its findings; Claude will post them as a comment on the kick-off issue.
