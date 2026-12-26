# Expense approvals · Your first hour with Codex

You've inherited a small expense tool from another team. Finance says every expense of **10,000 or more** needs a manager's review. A colleague thinks one slipped through. Can you reproduce it, fix it and make rejections easier to understand?

A coding agent can read files, edit them and run commands in your project. You'll give Codex one task at a time and check its work before moving on. All amounts here are fictional whole currency units. Each run starts fresh in memory.

> **Safe habits**
> Never paste secrets or confidential data. Always review changes. Always run tests yourself.

## Setup · 0–5 minutes

First, open a terminal and check your Node version.

```sh
node --version
```

Use Node 22.18+ on the 22.x line or Node 24+. If needed, install [Node 24](https://nodejs.org/en/download) with npm. You'll also need Git and access to your team's approved Codex environment. The demo itself needs no account, keys or package installation.

Copy the repository's clone URL (or its absolute folder path for a local workshop). Replace the quoted placeholder below, keeping the quotes.

```sh
git clone "REPLACE_WITH_URL_OR_PATH" expense-approvals
cd expense-approvals
```

Open this cloned folder as a project in Codex. Start a new chat with the local folder selected. Paste each quoted prompt into that chat. Run the commands in your own terminal inside the same folder. Start on `main` and save the `solution` branch for comparison after the hour.

## Run it · 5–10 minutes

```sh
npm start
npm test
```

Look for these lines before the manager acts.

```text
Team lunch | 2,500 | Approved
Office monitor | 10,000 | Approved
Business travel | 15,000 | Pending
```

The manager then rejects the travel expense. Expect **3 passed, 1 skipped**. Which purchase would you ask Finance about? What did the test suite leave unchecked?

> **Undo**
> In this fresh practice clone, run `git restore .` from the project root to discard **all unstaged edits to tracked files**, including your own. It leaves staged changes and new files alone. Save any work you want to keep first.

## Mission 1 · Ask the agent to explain the code · 10–20 minutes

> Read this project without changing any files. Trace the 15,000 travel expense from submission through the manager's decision. Name the files and functions involved. Where would I look to check the policy? Stop after explaining.

Expect a trip from `demo.ts` to `submit` in `expenses.ts`, then from Pending to Rejected through `reject`.

**Check the agent's work** — Open those functions and trace the calls yourself. Run `git diff` (no output) and `npm test` (3 passed, 1 skipped). Accept the explanation only if you can point to where the initial status is chosen.

## Mission 2 · Find and fix the planted bug · 20–35 minutes

> Finance requires manager review for expenses of 10,000 or more. Enable the skipped test, run the suite and explain the failure. Only edit the test file. Stop before fixing the application.

Run `git diff` and `npm test`. The diff shows removed lines with a minus and additions with a plus. Press q if Git opens a pager. Confirm the assertion stayed intact. Expect **3 passed, 1 failed**. The monitor was Approved when the test expected Pending.

> Make the smallest change to the application that fixes the failing test. Keep the tests unchanged. Run them and explain what happens at 9,999, 10,000 and 10,001.

**Check the agent's work** — Run these commands yourself.

```sh
git diff
npm test
npm start
```

Expect only the enabled test and a small policy change. Look for **4 passed, 0 skipped** and a Pending monitor. Lunch should still be Approved. If the agent says it's fixed but a test still fails, trust the test.

Once satisfied, accept any pending edits and save a local checkpoint so you can undo Mission 3 independently.

```sh
git add expenses.ts expenses.test.ts
git -c user.name="Workshop" -c user.email="workshop@example.invalid" commit -m "Require review at the approval limit"
```

## Mission 3 · Add a rejection reason with a test · 35–55 minutes

> Managers want staff to know why an expense was rejected. Make reject accept a reason and store it on the expense. Update existing calls and display “Missing receipt” for the rejected travel expense in the demo. Add one test that checks the saved reason. Keep all four existing checks and run the suite.

Expect changes in the expense model, the demo and the tests.

**Check the agent's work** — Run the following before accepting.

```sh
git diff
npm test
npm start
```

Read the new assertion. Does it check the stored reason, or could it pass just because the status is Rejected? Expect **5 passed, 0 skipped**. Only the rejected travel line should show Missing receipt. Confirm the monitor still needs review, then keep the changes.

## Wrap up · 55–60 minutes

Explain to a teammate why the initial green run missed the problem. Show the test that now catches it. For an optional comparison without switching branches, run `git diff origin/solution -- expenses.ts expenses.test.ts demo.ts`. Different implementations can meet the same policy.

## Author's notes

I used Codex to build the starter and rehearse the missions in a separate clone. I checked the initial output, reproduced the failure before editing the rule, then reran the demo and tests after each change. Node runs the erasable TypeScript directly without type checking.

One change I'd make after the first workshop is to replace the scripted travel decision with a learner-chosen example so each pair has to predict a new outcome.

[Four-week team program](program.md)
