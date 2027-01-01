# All the tests pass. One expense shouldn't.

You've inherited another team's expense tool. Finance says every expense of **10,000 or more** needs manager approval. One slipped through. In the next hour, you'll use Codex to trace the decision, fix it and help staff understand rejections.

The demo resets in memory each run. Assume valid positive whole-number amounts and verified identities.

## Before you begin
- Use the Codex desktop app with team-approved access. Codex can read files, edit them and run commands.
- Send quoted prompts in Codex chat. Run shell commands yourself in a terminal.
- An approval request asks permission for a specific action. Read it first. It's safe to decline if unsure and ask for an explanation.
- To interrupt Codex, click **Stop** beside the chat input. Check for edits already made.

> **Safe habits** — Never paste secrets or confidential data. Always review changes and run tests yourself.

## Setup · 0–5 minutes

```sh
node --version
```

Use Node 22.18+ on the 22.x line or Node 24+, npm and Git. [Install Node](https://nodejs.org/en/download) if needed. No packages, keys or accounts are required for the demo.

Clone the starter project.

```sh
git clone https://github.com/saqlaindigu/expense-approvals.git expense-approvals
cd expense-approvals
```

Open that folder in Codex and start a local chat. Stay on `main`. Keep your terminal in the same folder.

## Run it · 5–10 minutes

```sh
npm start
npm test
```

```text
Team lunch | 2,500 | Approved
Office monitor | 10,000 | Approved
Business travel | 15,000 | Pending
```

The manager then rejects travel. Expect **3 passed, 1 skipped**. Which expense breaks the rule?

### Review after every prompt

```sh
git status --short
git diff HEAD
npm test
```

Status lists changed files. Open any new files marked `??` separately. The diff shows staged and unstaged tracked edits. Read removals (−) and additions (+). Press q to exit the pager. Only keep edits after checking the diff and tests.

> **Undo** — In this practice clone, `git restore .` from the root discards all unstaged tracked edits, including yours. It leaves staged edits and new files alone. Save work you want to keep first.

## Mission 1 · Ask the agent to explain the code · 10–20 minutes

> Without changing files, trace the 15,000 travel expense from submission through the manager's decision. Name the files and functions involved. Where is the policy applied? Stop after explaining.

**Check the agent's work** — Trace `demo.ts` → `submit` → `reject` in `expenses.ts`. Can you point to the initial status decision? Run the review commands. Expect no changes and **3 passed, 1 skipped**.

## Mission 2 · Find and fix the planted bug · 20–35 minutes

> Finance requires review for expenses of 10,000 or more. Enable the skipped test, run it and explain the failure. Only edit the test file. Stop before fixing the application.

Run the review commands. Confirm the assertion stayed intact. Expect **3 passed, 1 failed**. The monitor was Approved when the test expected Pending.

> Make the smallest application change that fixes the failing test. Keep tests unchanged. Run them and explain what happens at 9,999, 10,000 and 10,001.

**Check the agent's work** — Repeat the review commands. Expect only the enabled test and a small policy change. Verify **4 passed, 0 skipped**. Run `npm start`. The monitor should be Pending and lunch Approved. If the agent says it's fixed but a test still fails, trust the test.

Save a checkpoint so you can undo Mission 3 separately.

```sh
git add expenses.ts expenses.test.ts
git commit -m "Require review at the approval limit"
```

If Git reports a missing identity, use `git -c user.name="Workshop" -c user.email="workshop@example.invalid" commit -m "Require review at the approval limit"` for this practice commit.

### Four ingredients to reuse

| Ingredient | Example |
| --- | --- |
| Context | Finance requires review at 10,000 or more. |
| Task | Fix the failing boundary case. |
| Constraints | Keep the change small and preserve the tests. |
| Verification | Run tests and explain the results below, at and above the limit. |

## Mission 3 · Add a rejection reason with a test · 35–55 minutes

> Make reject accept a reason and store it on the expense. Update existing calls. Display “Missing receipt” for rejected travel in the demo. Add one test for the saved reason. Keep all four existing checks and run the suite.

**Check the agent's work** — Run the review commands. Inspect the model, demo and tests. Does the new test check the saved reason or just the status? Expect **5 passed, 0 skipped**. Run `npm start`. Only rejected travel should show Missing receipt. The monitor should still be Pending.

## Write your own prompt · 55–60 minutes

Can a manager reject an already-approved expense? Use the four ingredients to ask Codex to investigate and explain only, without changing files. Check its explanation against the code. Compare status and diff before and after to confirm your Mission 3 work is unchanged.

Optional comparison with the reference implementation — `git diff origin/solution -- expenses.ts expenses.test.ts demo.ts`. Different implementations can meet the same policy.

## Author's notes

I built the starter with Codex and rehearsed the missions in a separate clone. Node runs the TypeScript without type checking.

| Clean clone check | Result |
| --- | --- |
| Node 22.18.0 and 24.24.0 | Both branches ran without installing packages |
| main | 3 passed, 1 skipped |
| Mission 2 | 1 expected failure, then 4 passed |
| solution | 5 passed, 0 skipped |

No first-time user has tried the workshop yet.

**What I'd change** — I’d give learners the rejection-reason task without a prepared prompt and offer a hint if they get stuck. That would show whether they can scope a change and verify it independently.

[Four-week team program](program.md)

## Troubleshooting

| If Codex… | Try this |
| --- | --- |
| Fixes the bug too soon | Undo the edits and repeat the reproduction prompt. |
| Changes the expected result | Restore the original assertion and ask for an application fix. |
| Adds a package | Ask for a version using only built-in Node features. |
| Reports success while tests fail | Share the failing assertion and ask for a diagnosis before edits. |

> Stop making changes. Explain which files you modified, why you modified them, and which of my original instructions you followed. Wait for my confirmation before continuing.
