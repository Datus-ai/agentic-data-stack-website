#!/usr/bin/env python3
"""Generate the public, blank agent-readiness evaluation templates.

Uses only the Python standard library. Run with --check to verify the committed
assets without writing them. Edit the content here, then regenerate the assets.
"""

from __future__ import annotations

import argparse
import csv
import io
from pathlib import Path
import sys
import zipfile


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "public" / "downloads" / "agent-readiness"
TEMPLATE_DATE = "2026-12-04"
ZIP_TIMESTAMP = (2026, 12, 4, 0, 0, 0)
PRINCIPLE_IDS = ("P1", "P2", "P3", "P4", "P5", "P6")

CONTENT = {
    "en": {
        "source": "https://agenticdatastack.org/blog/agentic-data-stack-evaluation-framework",
        "status": "Unverified",
        "principles": (
            ("Well-Designed CLI/MCP", "Confirm that the required workflow steps are available through CLI/MCP with typed inputs, structured outputs and actionable errors.\nCheck repeat calls for idempotency and preview state-changing operations."),
            ("Progressive Exposure — Skills & Docs", "Start with the quickstart and consult the cookbook, reference and troubleshooting material as needed.\nRecord which reusable skills or documented recovery paths the task needs."),
            ("Versioning & Rollback", "Record the data, code, metric and configuration versions used by the task.\nCompare a controlled change with the previous version, restore the prior state and check a repeat run."),
            ("Lightweight Client & Serverless Scalability", "Record setup dependencies and time to the first successful operation.\nAt team-agreed concurrency levels, record capacity behavior and costs on a consistent basis."),
            ("Low Latency & Cost-Effective Modes", "Run a representative task in the interactive and batch modes relevant to your workflow.\nRecord latency, cost basis, output agreement and the changes needed to switch modes."),
            ("Stability & Robustness", "In an agreed test environment, introduce a controlled transient failure and observe retry, partial-failure status and recovery.\nCheck interface compatibility against the recorded version."),
        ),
        "assessment_headers": (
            "Principle ID", "Principle", "Suggested check",
            "Task ID(s)", "Representative task", "Component and version",
            "Agent/model and configuration version", "Execution role and permissions",
            "Environment and data version", "Expected result and team acceptance criteria",
            "Actual result", "Evidence reference", "Status", "Not applicable reason",
            "Next action", "Owner", "Reviewer", "Tested at (include time zone)",
        ),
        "mission_headers": (
            "Task ID", "Principle ID(s)", "Representative task", "Component and version",
            "Agent/model and configuration version", "Execution role and permissions",
            "Environment and data version", "Expected result and team acceptance criteria",
            "Actual result", "Evidence reference", "Status (blank = Unverified)",
            "Not applicable reason", "Human intervention and recovery notes",
            "Latency and unit", "Cost, currency and billing basis", "Next action",
            "Owner", "Reviewer", "Started at (include time zone)",
            "Finished at (include time zone)",
        ),
    },
    "zh": {
        "source": "https://agenticdatastack.org/zh/blog/agentic-data-stack-evaluation-framework",
        "status": "未验证",
        "principles": (
            ("设计良好的 CLI/MCP", "确认任务所需步骤可通过 CLI/MCP 完成，并检查类型化输入、结构化输出和可执行的错误信息。\n重复调用以检查幂等性，在改变状态前检查预览能力。"),
            ("渐进式暴露知识——Skills 与文档", "从快速开始入手，按需查阅操作手册、参考规范和故障排查材料。\n记录任务需要的可复用 Skill 或已有恢复路径。"),
            ("版本管理与回滚", "记录任务使用的数据、代码、指标和配置版本。\n在受控变更前后比较结果，恢复到前一状态，并检查重复执行。"),
            ("轻量客户端与 Serverless 弹性", "记录安装依赖和首次成功操作所需时间。\n在团队约定的并发级别下，记录容量变化，并按相同口径记录成本。"),
            ("低延迟与成本优化双模式", "针对工作流需要的交互和批处理模式，执行有代表性的任务。\n记录延迟、成本口径、结果是否一致，以及切换模式需要的修改。"),
            ("稳定性与鲁棒性", "在约定的测试环境中引入受控的临时故障，观察重试、部分失败状态和恢复过程。\n对照已记录版本检查接口兼容性。"),
        ),
        "assessment_headers": (
            "原则 ID", "原则", "建议检查（测试计划，非执行结果）", "任务 ID",
            "代表性任务", "组件及版本", "Agent/模型及配置版本", "执行角色及权限",
            "环境及数据版本", "期望结果及团队验收标准", "实际结果", "证据引用",
            "状态", "不适用说明", "下一步", "负责人", "复核人", "测试时间（含时区）",
        ),
        "mission_headers": (
            "任务 ID", "原则 ID", "代表性任务", "组件及版本", "Agent/模型及配置版本",
            "执行角色及权限", "环境及数据版本", "期望结果及团队验收标准", "实际结果",
            "证据引用", "状态（空白=未验证）", "不适用说明", "人工介入及恢复记录",
            "延迟及单位", "成本、币种及计费口径", "下一步", "负责人", "复核人",
            "开始时间（含时区）", "结束时间（含时区）",
        ),
    },
}


def csv_bytes(headers: tuple[str, ...], rows: list[list[str]], locale: str) -> bytes:
    stream = io.StringIO(newline="")
    writer = csv.writer(stream, lineterminator="\r\n")
    writer.writerow(headers)
    writer.writerows(rows)
    return stream.getvalue().encode("utf-8-sig" if locale == "zh" else "utf-8")


def assessment_csv(locale: str) -> bytes:
    content = CONTENT[locale]
    rows = []
    for principle_id, (title, check) in zip(PRINCIPLE_IDS, content["principles"]):
        row = [principle_id, title, check] + [""] * 9 + [content["status"]] + [""] * 5
        rows.append(row)
    return csv_bytes(content["assessment_headers"], rows, locale)


def mission_csv(locale: str) -> bytes:
    headers = CONTENT[locale]["mission_headers"]
    # These are input space, not task records or evidence of any execution.
    return csv_bytes(headers, [[""] * len(headers) for _ in range(5)], locale)


def worksheet_markdown(locale: str) -> bytes:
    content = CONTENT[locale]
    principle_rows = "\n".join(
        f"| {principle_id} | {title} | {content['status']} | | | | | |"
        for principle_id, (title, _) in zip(PRINCIPLE_IDS, content["principles"])
    )
    if locale == "en":
        text = f"""# Agent-readiness evaluation worksheet

Template date: December 4, 2026 ({TEMPLATE_DATE})

Source: [Agentic Data Stack Evaluation Framework: 6 Principles]({content['source']})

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
{principle_rows}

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
"""
    else:
        text = f"""# Agent-readiness 评估工作表

模板日期：2026 年 12 月 4 日（{TEMPLATE_DATE}）

来源：[Agentic Data Stack 评估框架：六项原则]({content['source']})

在团队工作区中使用建议检查与空白记录，评估具体部署。将填写后的副本与对应证据、版本一同保存。

## 文件

| 用途 | 单文件下载名称 | 中文 ZIP 内名称 |
| --- | --- | --- |
| 六项原则评估表 | `assessment-zh.csv` | `assessment.csv` |
| 空白任务记录 | `mission-log-zh.csv` | `mission-log.csv` |
| 填写说明和详细记录模板 | `worksheet-zh.md` | `worksheet.md` |

CSV 以英文逗号分隔，含逗号或换行的字段会用双引号包裹。中文 CSV 带 UTF-8 BOM，方便 Excel 识别。如果表格软件没有自动分列，请以 UTF-8 编码、逗号分隔导入，并启用文本换行以阅读建议检查。CSV 不含下拉选项或自动校验。

## 填写步骤

1. 将文件复制到团队工作区，为评估填写 ID、范围、负责人和日期。记录组件、Agent/模型、配置和数据版本，让同事可以复现。
2. 选择能代表目标工作流的任务，在执行前写明期望结果和团队验收标准。延迟或成本目标须说明单位和计费口径。
3. 在评估表中用任务 ID 连接每项原则。保留 `P1` 至 `P6`，便于中英文记录对应。某项原则需要多个独立检查时，可以复制该行。
4. 用任务记录计划任务并逐次记录执行。为每项任务分配 ID，按需增行。复核证据之前，状态保留“未验证”。记录实际发生的失败、人工介入、重试和恢复。
5. 补充可复现的证据，如内部测试输出、执行 ID、查询或指标定义版本、变更差异和恢复记录。将实测观察与制定计划时使用的文档一同记录。
6. 依据验收标准复核证据，填写状态、下一步和负责人。“不适用”必须说明原因、对应范围及复核人。版本、执行身份或验收标准变化后，新增带日期的执行记录，保留原有观察。

## 状态含义

| 状态 | 含义 |
| --- | --- |
| 未验证 | 尚未执行相关测试，或证据不足。这是初始状态。 |
| 通过 | 已观察到的证据满足团队为该任务、环境和版本设定的标准。 |
| 未通过 | 已观察到的证据不满足标准。记录差异和下一步。 |
| 不适用 | 该项检查不属于声明的工作流范围。必须填写原因、范围和复核人。能力未知时应保留“未验证”。 |

填写 CSV 时请统一使用以上标签。尚未观察到的结果保留空白和“未验证”。总结应说明实测范围及未解决的检查项。

## 评估记录

- 评估 ID：[填写]
- 团队及负责人：[填写]
- 复核日期及时区：[填写]
- 目标工作流及边界：[填写]
- 组件及精确版本：[填写]
- Agent/模型、配置及可复用 Skill 版本：[填写]
- 环境及数据快照或版本：[填写]
- 执行角色及权限：[填写]
- 团队验收标准及测量单位：[执行前填写]
- 证据位置及复核人：[填写]

## 原则复核

原则标题对应原框架。`assessment-zh.csv` 中的建议检查是测试计划提示，不代表任何产品已经具备相应能力。

| ID | 原则 | 状态 | 关联任务 ID | 证据 | 不适用说明 | 下一步 | 负责人 |
| --- | --- | --- | --- | --- | --- | --- | --- |
{principle_rows}

## 详细任务记录

每次执行复制以下区块。变更后重测时使用新的任务 ID，以区分不同执行。

### 任务 [填写 ID]

- 原则 ID：[选择 P1–P6]
- 代表性任务及目标：[填写]
- 组件及精确版本：[填写]
- Agent/模型及配置版本：[填写]
- 使用的 Skill 或文档版本：[填写]
- 执行角色及权限：[填写]
- 环境及数据版本：[填写]
- 前置条件及可复现步骤：[填写]
- 期望结果及验收标准：[执行前填写]
- 开始和结束时间，含时区：[填写]
- 实际结果：[实测前保留空白]
- 证据引用：[填写可复现的引用]
- 人工介入及原因：[实测前保留空白]
- 失败、重试及恢复记录：[实测前保留空白]
- 如测试了回滚，记录回滚前后版本：[实测前保留空白]
- 如测量了延迟，记录数值及单位：[实测前保留空白]
- 如测量了成本，记录数值、币种及计费口径：[实测前保留空白]
- 状态：未验证
- 选择“不适用”时的原因及范围：[不适用时必填]
- 下一步及负责人：[填写]
- 复核人及复核日期：[填写]

## 保留可复核的历史

将填写后的 Markdown、CSV 和评估证据引用保存在团队仓库中。保留原有任务 ID，后续重测使用新 ID 新增带日期的记录。复核时说明测试过的版本和角色、仍未验证的检查项，以及下一步的负责人。
"""
    return text.encode("utf-8")


def zip_bytes(files: dict[str, bytes]) -> bytes:
    stream = io.BytesIO()
    with zipfile.ZipFile(stream, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for name, data in files.items():
            info = zipfile.ZipInfo(name, date_time=ZIP_TIMESTAMP)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            info.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(info, data, compresslevel=9)
    return stream.getvalue()


def readme_markdown() -> bytes:
    return f"""# Agent-readiness evaluation templates / 评估模板

Template date / 模板日期：{TEMPLATE_DATE} (December 4, 2026).

Download and fill in the files within your team. These are blank templates and suggested checks, with no completed evaluations or observed mission results. Completed copies stay in your team's workspace. No account, upload or mailing-list subscription is required.

下载后在团队内填写。文件仅包含空白模板和建议检查，没有已完成的评估或真实任务结果。填写后的文件保存在团队自己的工作区，无需注册、上传内容或订阅邮件。

| Language / 语言 | Assessment / 评估表 | Task log / 任务记录 | Guide and detailed template / 说明与详细模板 | Package / 下载包 |
| --- | --- | --- | --- | --- |
| English | `assessment-en.csv` | `mission-log-en.csv` | `worksheet-en.md` | `agent-readiness-en.zip` |
| 中文 | `assessment-zh.csv` | `mission-log-zh.csv` | `worksheet-zh.md` | `agent-readiness-zh.zip` |

Each ZIP contains only its language's `assessment.csv`, `mission-log.csv` and `worksheet.md`. The Chinese CSV files include a UTF-8 BOM. P1–P6 are stable across languages. Assessment rows begin as Unverified/未验证. Task-log rows are completely blank; a blank status means Unverified/未验证 and a row without a task ID is not a recorded mission. Not applicable/不适用 requires a reason and reviewer, as described in the Markdown guide.

每个 ZIP 只包含对应语言的 `assessment.csv`、`mission-log.csv` 和 `worksheet.md`。中文 CSV 带 UTF-8 BOM。中英文使用相同的 P1–P6。评估表默认“未验证”，任务记录为空白，空白状态表示“未验证”，没有任务 ID 的行不算已执行任务。选择“不适用”时，须按 Markdown 说明填写原因和复核人。

## Sources / 来源

- English: [Agentic Data Stack Evaluation Framework]({CONTENT['en']['source']})
- 中文：[Agentic Data Stack 评估框架]({CONTENT['zh']['source']})

The templates follow the framework's six principles. They set no product scores, aggregate rating or universal numerical acceptance thresholds. Teams define their criteria before testing and preserve actual evidence.

模板遵循原框架的六项原则，不预填产品评分、数字总分或统一验收阈值。团队应在执行前定义标准，并保留实际证据。

## Maintaining these public files

The source of these public assets is `scripts/generate-evaluation-worksheets.py`. Regenerate with `python3 scripts/generate-evaluation-worksheets.py`; verify committed output with `python3 scripts/generate-evaluation-worksheets.py --check`. The generator uses the standard library, a fixed template date and fixed ZIP metadata so repeated runs with unchanged inputs produce identical files. Edit downloaded team copies separately from these public templates.
""".encode("utf-8")


def build_assets() -> dict[str, bytes]:
    assets = {"README.md": readme_markdown()}
    for locale in CONTENT:
        assessment = assessment_csv(locale)
        missions = mission_csv(locale)
        worksheet = worksheet_markdown(locale)
        assets.update({
            f"assessment-{locale}.csv": assessment,
            f"mission-log-{locale}.csv": missions,
            f"worksheet-{locale}.md": worksheet,
            f"agent-readiness-{locale}.zip": zip_bytes({
                "assessment.csv": assessment,
                "mission-log.csv": missions,
                "worksheet.md": worksheet,
            }),
        })
    return assets


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verify generated files without writing")
    parser.add_argument("--output-dir", type=Path, default=OUTPUT_DIR, help="output directory")
    args = parser.parse_args()
    assets = build_assets()
    if args.check:
        mismatches = [
            name for name, expected in assets.items()
            if not (args.output_dir / name).is_file() or (args.output_dir / name).read_bytes() != expected
        ]
        if mismatches:
            print("Generated assets are missing or differ: " + ", ".join(mismatches), file=sys.stderr)
            return 1
        print(f"Verified {len(assets)} generated worksheet assets.")
        return 0
    args.output_dir.mkdir(parents=True, exist_ok=True)
    for name, data in assets.items():
        (args.output_dir / name).write_bytes(data)
    print(f"Generated {len(assets)} worksheet assets in {args.output_dir}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
