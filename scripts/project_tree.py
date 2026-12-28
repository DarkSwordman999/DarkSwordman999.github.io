"""Build a bilingual project hierarchy from the public profile README."""
from __future__ import annotations

import html
import re

ROW = re.compile(r"^\|\s*(?:\d+\s*\|\s*)?\[([^\]]+)\]\(https://github\.com/DarkSwordman999/([^/\s)]+)\)", re.I)
SUMMARY = re.compile(r"<summary>(.*?)</summary>")
REPO = re.compile(r"^[A-Za-z0-9._-]{1,100}$")


def label(value):
    return html.unescape(re.sub(r"<[^>]*>", "", value)).strip()[:180]


def parse_readme(text):
    """Preserve details/heading order and use only owned repository names."""
    stack, rows, seen = [], [], set()
    heading = ""
    for line in text.splitlines():
        stripped = line.strip()
        if re.fullmatch(r"<details(?:\s+[^>]*)?>", stripped):
            stack.append("")
            if len(stack) == 1:
                heading = ""
            continue
        if stripped == "</details>":
            if stack:
                stack.pop()
            if not stack:
                heading = ""
            continue
        summary = SUMMARY.search(stripped)
        if summary and stack:
            stack[-1] = label(summary.group(1))
            continue
        if stripped.startswith("### ") and stack:
            heading = label(stripped[4:])
        match = ROW.match(stripped)
        if not match or not stack or not stack[0]:
            continue
        name, repo = match.groups()
        if not REPO.fullmatch(repo) or repo.casefold() in seen:
            continue
        seen.add(repo.casefold())
        path = [part for part in stack if part]
        if len(path) == 1 and heading:
            path.append(heading)
        rows.append({"repo": repo, "label": label(name), "path": path})
    if not rows:
        raise ValueError("No project rows in public profile README")
    return rows
