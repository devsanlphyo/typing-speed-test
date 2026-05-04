---
name: git-workflow
description: Use when you need to ensure tracking the project changes. This skill is use to commit the meaningful changes to the git repository automatically.
---

# Git Workflow Skill

## Overview
This skill provides a robust, agent-centric workflow for managing code changes. It focuses on maintaining a clean commit history, logical branching, and ensuring that every significant change is safely tracked and documented.

## Core Directives
1. **Never work on `main` directly**: Always create a feature or bugfix branch.
2. **Atomic Commits**: Group changes by logical feature or fix. Avoid "mega-commits" that mix unrelated changes.
3. **Conventional Commits**: Use the [Conventional Commits](https://www.conventionalcommits.org/) specification for all commit messages.
4. **Clean Diffs**: Always review `git diff` before staging to ensure no accidental changes (like secrets or debug logs) are included.

## The Standard Workflow

### Phase 1: Preparation
Synchronize with the remote repository to ensure a clean starting point.
```powershell
git checkout main
git pull origin main
```

### Phase 2: Branching
Create a new branch with a prefix (`feat/`, `fix/`, `docs/`, `refactor/`) and a descriptive name.
```powershell
git checkout -b <prefix>/<short-description>
```
*Example: `git checkout -b feat/wpm-calculation`*

### Phase 3: Incremental Commits
As you work, commit logical chunks of progress.
1. **Review**: `git status` and `git diff`
2. **Stage**: `git add <specific-files>`
3. **Commit**: `git commit -m "<type>(<scope>): <description>"`
    - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`.
    - Scope: Optional, e.g., `(ui)`, `(api)`, `(logic)`.

### Phase 4: Integration
Once the task is complete and verified:
1. **Push**: `git push origin <branch-name>`
2. **Pull Request**: Instruct the user to create or review a PR.

## Agent Automation (Self-Correction & Tracking)
When tasked with "automatic tracking", the agent MUST:
- Run `git status` after every major file modification.
- If changes are significant, suggest a checkpoint commit to the user.
- Use `git diff --cached` to double-check staged changes before committing.

## Commit Message Cheat Sheet
- `feat`: A new feature for the user.
- `fix`: A bug fix for the user.
- `docs`: Changes to the documentation.
- `style`: Formatting, missing semi colons, etc; no production code change.
- `refactor`: Refactoring production code, eg. renaming a variable.
- `chore`: Updating build tasks, dependencies, etc; no production code change.

## Conflict Resolution Guidance
If a merge conflict occurs:
1. Use `git status` to find unmerged paths.
2. Open the affected files and locate conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).
3. Resolve the logic, remove markers.
4. `git add <resolved-file>`
5. `git commit` to finalize.
