<!-- Title: [TASK-ID] Short title, e.g. "[FS-07] Add planner workflow". Planner-only edits use [PLANNER]. -->

Task: TASK-ID

## What changed

<!-- One or two sentences. Link the task heading in PLANNER.md. -->

## Acceptance criteria

<!-- Copy the task's criteria from PLANNER.md and tick only what you verified. -->

- [ ]

## Evidence (what actually ran)

<!-- Exact commit, commands or checks that ran, widths tested, and the result. Mark anything not run as "not run". Never record a pass for a check that did not run. -->

| Check | Result (pass / fail / not run) | Evidence |
| --- | --- | --- |
| | | |

## Author checklist

- [ ] One task only, and this branch is named `<agent>/<TASK-ID>-<slug>`
- [ ] PLANNER.md: this task's Status is `in-review` (or `done` after approval), Owner and Reviewer are set, PR link added
- [ ] Follow-ups the reviewer suggested are added to PLANNER.md as `proposed`, not done here
- [ ] No secrets, client files, personal data or new third-party dependencies

## Reviewer checklist (the other agent, not the author)

- [ ] Read the exact diff at the latest commit, and named that commit in the review
- [ ] Each acceptance criterion is met, with evidence that actually ran
- [ ] Findings use: severity (blocker / important / polish), where, impact, smallest fix, evidence
- [ ] Suggested improvements are listed as follow-ups, separate from blockers
- [ ] Verdict given: approve, or request changes

## Merge (author agent, after approval)

Squash-merge, and keep these trailers in the commit message. Add `Reviewed-By` only after that reviewer has actually approved.

```
Task: TASK-ID
Co-Authored-By: <author agent>
Reviewed-By: <reviewer agent>
```
