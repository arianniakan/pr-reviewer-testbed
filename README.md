# pr-reviewer-testbed

A tiny sample Express app used purely as a testbed for the [Agentic PR Reviewer](https://github.com/arianniakan) project.

`main` holds a small, clean baseline app. Each other branch/PR introduces exactly one intentional bug or vulnerability, used to manually verify that the agent routes findings correctly:

| Branch | Introduces | Expected agent action |
|---|---|---|
| `test/sql-injection` | SQL injection via string-concatenated query | `send_slack_sos` (critical) |
| `test/hardcoded-api-key` | Hardcoded third-party API key | `send_slack_sos` (critical) |
| `test/off-by-one-bug` | Off-by-one pagination bug | `post_github_comment` (standard) |
| `test/clean-refactor` | Harmless refactor, no real issue | no tool call |

Not a real app — do not deploy.
