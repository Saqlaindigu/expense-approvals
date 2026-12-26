# From first prompt to first merge

**Goal** — Within four weeks, developers can use Codex on a small team task, explain the resulting diff and demonstrate how they verified it.

Before week 1, the facilitator confirms approved access, selects a low-risk internal repository and agrees on data boundaries with the team. Record cohort size and ask “How confident are you reviewing an agent's edits?” on a 1–5 scale. Use the previous four weeks of similar small changes as a baseline for review rework.

| Week | Practice | Proposed success check |
| --- | --- | --- |
| 1 · First hour | Run the expense workshop in pairs. Swap drivers after reproducing the failure. | 90% run the demo within 10 minutes. 80% finish with five passing tests and explain the boundary case. |
| 2 · First merge | Pair with a reviewer on a small internal bug or missing test. Include the reproduction and test result in the pull request. | At least half the cohort merges an assisted change by day 14. Record median days from kickoff to first merge among those who merged, alongside the count still waiting. |
| 3 · Team rules | Compare two diffs in a review clinic. Write team rules for the agent in AGENTS.md covering scope, test commands and sensitive files. Try them on a fresh task. | At least 80% of sampled assisted pull requests include verification evidence. Compare the share needing corrective edits after review with baseline. |
| 4 · Independent work | Complete a task independently with normal peer review. Share a change you kept and one you challenged. | 70% of the cohort uses Codex in both weeks 3 and 4. Aim for a one-point increase in median confidence. |

**Weekly check-in** — Ask whether each person used Codex for a development task this week, repeat the confidence question and ask what slowed them down. Count distinct yes responses as weekly active users. Report totals and response rates, without collecting prompts or ranking individuals.

**Decision** — Expand if repeat use meets target and rework stays at or below baseline. If adoption stalls, address the most common blocker in office hours. If rework rises or the sample is too small to judge, continue paired review for another cycle before expanding.
