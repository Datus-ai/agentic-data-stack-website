# Agent-readiness evaluation templates / 评估模板

Template date / 模板日期：2026-12-04 (December 4, 2026).

Download and fill in the files within your team. These are blank templates and suggested checks, with no completed evaluations or observed mission results. Completed copies stay in your team's workspace. No account, upload or mailing-list subscription is required.

下载后在团队内填写。文件仅包含空白模板和建议检查，没有已完成的评估或真实任务结果。填写后的文件保存在团队自己的工作区，无需注册、上传内容或订阅邮件。

| Language / 语言 | Assessment / 评估表 | Task log / 任务记录 | Guide and detailed template / 说明与详细模板 | Package / 下载包 |
| --- | --- | --- | --- | --- |
| English | `assessment-en.csv` | `mission-log-en.csv` | `worksheet-en.md` | `agent-readiness-en.zip` |
| 中文 | `assessment-zh.csv` | `mission-log-zh.csv` | `worksheet-zh.md` | `agent-readiness-zh.zip` |

Each ZIP contains only its language's `assessment.csv`, `mission-log.csv` and `worksheet.md`. The Chinese CSV files include a UTF-8 BOM. P1–P6 are stable across languages. Assessment rows begin as Unverified/未验证. Task-log rows are completely blank; a blank status means Unverified/未验证 and a row without a task ID is not a recorded mission. Not applicable/不适用 requires a reason and reviewer, as described in the Markdown guide.

每个 ZIP 只包含对应语言的 `assessment.csv`、`mission-log.csv` 和 `worksheet.md`。中文 CSV 带 UTF-8 BOM。中英文使用相同的 P1–P6。评估表默认“未验证”，任务记录为空白，空白状态表示“未验证”，没有任务 ID 的行不算已执行任务。选择“不适用”时，须按 Markdown 说明填写原因和复核人。

## Sources / 来源

- English: [Agentic Data Stack Evaluation Framework](https://agenticdatastack.org/blog/agentic-data-stack-evaluation-framework)
- 中文：[Agentic Data Stack 评估框架](https://agenticdatastack.org/zh/blog/agentic-data-stack-evaluation-framework)

The templates follow the framework's six principles. They set no product scores, aggregate rating or universal numerical acceptance thresholds. Teams define their criteria before testing and preserve actual evidence.

模板遵循原框架的六项原则，不预填产品评分、数字总分或统一验收阈值。团队应在执行前定义标准，并保留实际证据。

## Maintaining these public files

The source of these public assets is `scripts/generate-evaluation-worksheets.py`. Regenerate with `python3 scripts/generate-evaluation-worksheets.py`; verify committed output with `python3 scripts/generate-evaluation-worksheets.py --check`. The generator uses the standard library, a fixed template date and fixed ZIP metadata so repeated runs with unchanged inputs produce identical files. Edit downloaded team copies separately from these public templates.
