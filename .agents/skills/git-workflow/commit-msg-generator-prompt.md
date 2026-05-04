# Commit Message Generator Prompt

When you need to generate a commit message for staged changes:

1.  Run `git diff --cached` to see exactly what is being committed.
2.  Analyze the changes to determine the `type` and `scope`.
3.  Write a concise description (less than 50 characters) in the imperative mood (e.g., "add", "fix", "change").
4.  If the changes are complex, add a body with more details after a blank line.

## Examples:
- `feat(auth): add google oauth provider`
- `fix(logic): correct wpm calculation error`
- `docs: update setup instructions in README`
- `style(ui): fix alignment of the timer display`

## Output Format:
Your output should ONLY be the git command to run, e.g.:
`git commit -m "feat(scope): description"`
