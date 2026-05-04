---
name: git-workflow
description: Use when you need to ensure tracking the project changes. This skill is use to commit the meaningful changes to the git repository automatically.
---

# Git Workflow Skill

## Overview
This skill provides a robust, agent-centric workflow for managing code changes. It focuses on maintaining a clean commit history, logical branching, and ensuring that every significant change is safely tracked and documented.

> [!IMPORTANT]
> Always ensure you are working on a dedicated branch for each task. Never commit sensitive information (API keys, secrets) to the repository.

## Core Directives
1. **Never work on `main` directly**: Always create a feature or bugfix branch.
2. **Atomic Commits**: Group changes by logical feature or fix. Avoid "mega-commits" that mix unrelated changes.
3. **Conventional Commits**: Use the [Conventional Commits](https://www.conventionalcommits.org/) specification for all commit messages.
4. **Clean Diffs**: Always review `git diff` before staging to ensure no accidental changes (like secrets or debug logs) are included.

---

## The Standard Workflow

### Phase 1: Preparation
Synchronize with the remote repository to ensure a clean starting point.
```powershell
git checkout main
git pull origin main
```

### Phase 2: Branching
Create a new branch with a prefix and a descriptive name.
```powershell
git checkout -b <prefix>/<short-description>
```
**Prefixes:**
- `feat/` - New features
- `fix/` - Bug fixes
- `refactor/` - Code restructuring
- `docs/` - Documentation updates

### Phase 3: Incremental Commits
As you work, commit logical chunks of progress.
1. **Review**: `git status` and `git diff`
2. **Stage**: `git add <specific-files>`
3. **Commit**: `git commit -m "<type>(<scope>): <description>"`

> [!TIP]
> Use the `commit-msg-generator-prompt.md` in this skill folder to help generate consistent commit messages.

### Phase 4: Integration
Once the task is complete and verified:
1. **Push**: `git push origin <branch-name>`
2. **Pull Request**: Share the PR link with the user for review.

---

## Agent Automation Guidelines
When tasked with "automatic tracking", follow these rules:

- **Frequent Checkpoints**: If you modify more than 3 files or 50 lines of code, suggest a commit.
- **Verification First**: Never commit code that breaks the build. Run `npm run build` or tests before committing if applicable.
- **Descriptive Scopes**: If the project has a clear architecture (e.g., `ui`, `hooks`, `api`), use them as scopes in your commit messages.

## Commit Message Cheat Sheet

| Type | Purpose | Example |
| :--- | :--- | :--- |
| `feat` | A new feature | `feat(ui): add dark mode toggle` |
| `fix` | A bug fix | `fix(logic): correct wpm calculation` |
| `docs` | Documentation changes | `docs: update readme instructions` |
| `refactor` | Code restructuring | `refactor(hooks): simplify timer logic` |
| `style` | Formatting/White-space | `style: fix linting errors` |
| `chore` | Build/Tooling changes | `chore: update dependencies` |

## Conflict Resolution
If a merge conflict occurs:
1. **Locate**: Use `git status` to find conflicting files.
2. **Resolve**: Open files and look for markers:
   ```text
   <<<<<<< HEAD
   Current changes
   =======
   Incoming changes
   >>>>>>> branch-name
   ```
3. **Cleanup**: Choose the correct logic, remove markers, and `git add`.
4. **Finalize**: Run `git commit` to complete the merge.
