#!/usr/bin/env python3
"""Validate PLANNER.md and, for a pull request, its task link.

Usage:
  check_planner.py                      # validate PLANNER.md only
  check_planner.py --pr                 # also validate the PR in GITHUB_EVENT_PATH

Standard library only. Exits non-zero with a readable list of problems.
"""
import json
import os
import re
import sys

PLANNER = "PLANNER.md"
STATUSES = {"proposed", "todo", "claimed", "in-review", "changes-requested", "blocked", "done"}
OWNERS = {"claude", "codex", "alex", "unassigned"}
REVIEWERS = {"claude", "codex", "alex", "-"}
OPEN_PR_STATUSES = {"claimed", "in-review", "changes-requested", "done"}
READY_PR_STATUSES = {"in-review", "changes-requested", "done"}
HEADING = re.compile(r"^### ([A-Z]{2,5}-\d{2,4}) \S")
FIELD = re.compile(r"^- (Status|Owner|Reviewer|PR|Depends on|Acceptance criteria|Notes): *(.*?) *$")
CRITERION = re.compile(r"^\s+- \[[ xX]\] \S")
REQUIRED = ["status", "owner", "reviewer", "pr", "depends on", "acceptance criteria", "notes"]
TASK_REF = re.compile(r"\b([A-Z]{2,5}-\d{2,4}|PLANNER)\b")


def parse(path):
    tasks, problems, current = {}, [], None
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            m = HEADING.match(line)
            if m:
                current = m.group(1)
                if current in tasks:
                    problems.append(f"{path}:{n}: duplicate task ID {current}")
                tasks[current] = {"line": n, "criteria": 0}
                continue
            if line.startswith("## ") or line.startswith("### "):
                current = None
                continue
            f = FIELD.match(line)
            if current and f:
                key, value = f.group(1).lower(), f.group(2).strip("` ")
                tasks[current][key] = value if key in ("pr", "notes") else value.lower()
            elif current and CRITERION.match(line):
                tasks[current]["criteria"] += 1
    for tid, t in tasks.items():
        where = f"{path}:{t['line']}: {tid}"
        missing = [k for k in REQUIRED if k not in t]
        if missing:
            problems.append(f"{where}: missing field(s): " + ", ".join(m.capitalize() for m in missing))
        if t["criteria"] == 0:
            problems.append(f"{where}: needs at least one acceptance criterion as '  - [ ] ...'")
        if t.get("status") not in STATUSES:
            problems.append(f"{where}: Status must be one of {sorted(STATUSES)}, got {t.get('status')!r}")
        if t.get("owner") not in OWNERS:
            problems.append(f"{where}: Owner must be one of {sorted(OWNERS)}, got {t.get('owner')!r}")
        if t.get("reviewer") not in REVIEWERS:
            problems.append(f"{where}: Reviewer must be one of {sorted(REVIEWERS)}, got {t.get('reviewer')!r}")
        if t.get("owner") and t.get("owner") == t.get("reviewer"):
            problems.append(f"{where}: the reviewer cannot be the owner")
        other = {"claude": "codex", "codex": "claude"}.get(t.get("owner"))
        if other and t.get("status") in OPEN_PR_STATUSES and t.get("reviewer") != other:
            problems.append(f"{where}: a {t.get('status')} task owned by {t.get('owner')} needs Reviewer: {other}")
        if t.get("status") in {"claimed", "in-review", "changes-requested"} and t.get("owner") not in {"claude", "codex"}:
            problems.append(f"{where}: a {t.get('status')} task needs an agent owner (claude or codex)")
    return tasks, problems


def check_pr(tasks):
    event_path = os.environ.get("GITHUB_EVENT_PATH")
    if not event_path:
        return ["--pr needs GITHUB_EVENT_PATH"]
    with open(event_path, encoding="utf-8") as fh:
        pr = json.load(fh).get("pull_request") or {}
    title, body = pr.get("title") or "", (pr.get("body") or "").replace("\r", "")
    problems = []
    title_ref = re.match(r"^\[([A-Z]{2,5}-\d{2,4}|PLANNER)\] ", title)
    trailer = re.search(r"^Task: *([A-Z]{2,5}-\d{2,4}|PLANNER) *$", body, re.M)
    if not title_ref:
        problems.append("PR title must start with the task ID in brackets, e.g. '[FS-07] Short title' (or '[PLANNER] ...' for planner-only edits)")
    if not trailer:
        problems.append("PR body must contain a line 'Task: <ID>' (the PR template has it)")
    if title_ref and trailer and title_ref.group(1) != trailer.group(1):
        problems.append(f"PR title task {title_ref.group(1)} does not match body 'Task: {trailer.group(1)}'")
    tid = (title_ref or trailer).group(1) if (title_ref or trailer) else None
    if tid and tid != "PLANNER":
        task = tasks.get(tid)
        if not task:
            problems.append(f"Task {tid} is not in {PLANNER}")
        else:
            allowed = OPEN_PR_STATUSES if pr.get("draft") else READY_PR_STATUSES
            if task.get("status") not in allowed:
                state = "draft" if pr.get("draft") else "ready-for-review"
                problems.append(f"{tid} is '{task.get('status')}' in this branch's {PLANNER}; a {state} PR needs one of {sorted(allowed)}")
            number = pr.get("number")
            link = task.get("pr", "")
            names_pr = re.search(rf"(?:#|/pull/){number}(?!\d)", link) if number else None
            if not pr.get("draft") and number and not names_pr:
                problems.append(f"{tid}: set its PR field in {PLANNER} to this PR (#{number}) before review")
    return problems


def main():
    if not os.path.exists(PLANNER):
        print(f"{PLANNER} not found"); return 1
    tasks, problems = parse(PLANNER)
    if "--pr" in sys.argv:
        problems += check_pr(tasks)
    if problems:
        print("Planner check failed:")
        for p in problems:
            print(f"  - {p}")
        return 1
    counts = {}
    for t in tasks.values():
        counts[t["status"]] = counts.get(t["status"], 0) + 1
    print(f"{PLANNER} OK: {len(tasks)} tasks " + ", ".join(f"{k}={v}" for k, v in sorted(counts.items())))
    return 0


if __name__ == "__main__":
    sys.exit(main())
