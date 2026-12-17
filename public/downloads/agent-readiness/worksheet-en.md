# Agent-readiness evaluation worksheet

Template date: December 4, 2026 (2026-12-04)

Source: [Agentic Data Stack Evaluation Framework: 6 Principles](https://agenticdatastack.org/blog/agentic-data-stack-evaluation-framework)

Use these suggested checks and blank records to evaluate a deployment in your team's workspace. Keep the completed copy with the evidence and versions it describes.

## Files

| Purpose | Individual download | Name inside the English ZIP |
| --- | --- | --- |
| Six-principle assessment | `assessment-en.csv` | `assessment.csv` |
| Blank task records | `mission-log-en.csv` | `mission-log.csv` |
| Instructions and detailed record template | `worksheet-en.md` | `worksheet.md` |

The CSV files use commas as delimiters and quote fields containing commas or line breaks. If a spreadsheet application does not separate the columns, import as UTF-8 CSV with a comma delimiter. Wrap text to read the suggested checks. CSV has no dropdowns or automatic validation. The Chinese CSV files include a UTF-8 BOM for Excel.

## Use the templates

1. Copy the files into a team workspace. Give the evaluation an ID, a scope, an owner and a date. Record the component, agent/model, configuration and data versions so another team member can repeat the work.
2. Choose tasks that represent the intended workflow. Write the expected result and your team's acceptance criteria before execution. Define any latency or cost target with its unit and billing basis.
3. In the assessment, connect each principle to task IDs. Keep `P1` through `P6` unchanged so the English and Chinese files can refer to the same principles. Copy a row when a principle needs several distinct checks.
4. Use the mission log to plan tasks and record attempts. Give each task an ID and add rows as needed. Keep its status `Unverified` until the evidence is reviewed. Record failures, human intervention, retries and recovery as they occur.
5. Add reproducible evidence: an internal test output, run ID, query/definition version, diff or recovery record. Record observed behavior from the tests alongside any documentation used to plan them.
6. Review the evidence against the criteria. Record the status, next action and owner. A `Not applicable` decision needs a reason tied to the evaluation scope and a reviewer. After changing a version, identity or criterion, create a new dated attempt rather than silently replacing the old observation.

## Status definitions

| Status | Meaning |
| --- | --- |
| Unverified | No relevant test has run, or the evidence is insufficient. This is the starting state. |
| Pass | Observed evidence satisfies the team's stated criteria for the recorded task, environment and versions. |
| Fail | Observed evidence does not satisfy the stated criteria. Record the discrepancy and next action. |
| Not applicable | The check is outside the stated workflow. Fill in the reason, scope and reviewer. Unknown capability is `Unverified`, not `Not applicable`. |

Use these labels consistently when filling the CSV files. Leave unobserved results blank and unverified. Summaries should state the tested scope and unresolved checks.

## Evaluation record

- Evaluation ID: [fill in]
- Team and owner: [fill in]
- Review date and time zone: [fill in]
- Intended workflow and boundaries: [fill in]
- Components and exact versions: [fill in]
- Agent/model, configuration and reusable skill versions: [fill in]
- Environment and data snapshot/version: [fill in]
- Execution role and permissions: [fill in]
- Team acceptance criteria and measurement units: [fill in before execution]
- Evidence location and reviewer: [fill in]

## Principle review

The titles follow the source framework. Checks in `assessment-en.csv` are test-plan prompts, not claims about any product.

| ID | Principle | Status | Linked task IDs | Evidence | Not applicable reason | Next action | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P1 | Well-Designed CLI/MCP | Unverified | | | | | |
| P2 | Progressive Exposure — Skills & Docs | Unverified | | | | | |
| P3 | Versioning & Rollback | Unverified | | | | | |
| P4 | Lightweight Client & Serverless Scalability | Unverified | | | | | |
| P5 | Low Latency & Cost-Effective Modes | Unverified | | | | | |
| P6 | Stability & Robustness | Unverified | | | | | |

## Detailed task record

Copy this section for each attempt. Assign a new task ID to distinguish a rerun after a change.

### Task [fill in ID]

- Principle IDs: [choose P1–P6]
- Representative task and intended outcome: [fill in]
- Component and exact version: [fill in]
- Agent/model and configuration version: [fill in]
- Skill or documentation version used: [fill in]
- Execution role and permissions: [fill in]
- Environment and data version: [fill in]
- Preconditions and repeatable steps: [fill in]
- Expected result and acceptance criteria: [fill in before execution]
- Start and finish time, including time zone: [fill in]
- Actual result: [leave blank until observed]
- Evidence references: [fill in with reproducible references]
- Human interventions and reasons: [leave blank until observed]
- Failure, retry and recovery observations: [leave blank until observed]
- Versions before and after rollback, if tested: [leave blank until observed]
- Latency and unit, if measured: [leave blank until observed]
- Cost, currency and billing basis, if measured: [leave blank until observed]
- Status: Unverified
- Not applicable reason and scope, if selected: [required for Not applicable]
- Next action and owner: [fill in]
- Reviewer and review date: [fill in]

## Keep a reviewable history

Save the completed Markdown and CSV files with the evaluation's evidence references in your team's repository. Preserve earlier task IDs and add a new dated task record for a later attempt. In a review, state which versions and roles were tested, which checks remain unverified, and who owns the next action.
