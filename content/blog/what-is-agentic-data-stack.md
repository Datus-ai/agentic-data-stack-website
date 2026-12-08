---
title: "What Is an Agentic Data Stack? Architecture, Components, and a Practical Example"
description: "Understand the Agentic Data Stack: data agents, business context, storage, queries and pipelines, with governance, validation and human collaboration throughout."
date: "2026-12-08"
author: "Agentic Data Stack Community"
contentType: "practice"
keywords: ["what is an agentic data stack", "agentic data stack architecture", "data agents", "semantic layer", "agent infrastructure"]
tags: ["Architecture", "Fundamentals", "Data Agents", "Semantic Layer", "Agent Memory", "Evaluation"]
stackBlocks: ["data-analytic-agents", "data-engineering-agent", "metadata", "semantic-layer", "agent-memory", "agent-sandbox", "agent-observability"]
image: "/images/blog/agentic-data-stack-introduction-en.png"
---

An **Agentic Data Stack** is a data technology stack designed and evolved for AI agents. It helps agents understand data and business context, then carry out discovery, development, analysis and operations under governed, verifiable conditions.

The change concerns both **Data Agents** and the systems they use. An analytical agent needs a usable definition of a business metric, an authorized way to query it and evidence for the answer. A data engineering agent also needs interfaces for inspecting models, proposing changes, running tests and recovering from failures. Better reasoning and better infrastructure have to develop together.

This introduction follows the community's [Stack map](/stack): **Data Agents**, **Modern Data Stack** and **Agent Infra**. Governance, validation and human collaboration run across all three.

![Agentic Data Stack overview: Data Agents, Modern Data Stack and Agent Infra, with governance, validation and human collaboration across the stack.](/images/blog/agentic-data-stack-introduction-en.svg)

## What changes when agents use data systems

Data platforms already automate many tasks through scheduled jobs, APIs, orchestration and tests. Agentic workflows build on those capabilities. An agent can interpret a request, select tools and revise its plan based on results, within the scope a team gives it.

That makes several questions more visible:

- Can the agent discover relevant data and understand its meaning?
- Can it distinguish a maintained business definition from an inferred one?
- Which actions can its identity actually perform?
- Can a reviewer reconstruct the calculation or change?
- What happens when the request is ambiguous, a tool fails or a result disagrees with a known value?

A useful architecture makes these questions answerable through explicit definitions, interfaces and execution records. A successful tool call is one part of the evidence; the business result still needs to be checked.

## Three layers in the community map

The layers help organize capabilities and dependencies. A product can contribute to several parts of the stack; its deployment and particular features determine what it can do.

| Layer | Main responsibility | Capabilities to examine |
| --- | --- | --- |
| **Data Agents** | Plan and carry out data work using business context | Analytical, engineering and operations agents; context stores and context-building tools |
| **Modern Data Stack** | Store, process, describe and serve data | Sources, pipelines, storage, query engines, catalogs, semantics, ontology, quality and analytics |
| **Agent Infra** | Support the operation and improvement of agents | Memory, inference and post-training infrastructure, sandboxes and agent observability |

### Data Agents

A data analysis agent might turn a question into a metric request, query a supported model and explain the result. A data engineering agent might inspect lineage, propose a transformation and run its tests. An operations agent might investigate a failed pipeline and prepare a recovery action.

These tasks depend on context: schemas, metric definitions, valid relationships, previous decisions and relevant examples. Context-building tools and maintained context stores help make that knowledge available. Its owner, version and freshness matter when the agent uses it to make a decision.

Explore the [Data Agents directory](/agentic-data-tools?layer=data-agents) to see implementations across these roles.

### Modern Data Stack

The existing data platform supplies much of the execution foundation: warehouses, lakes, query engines, streaming and batch systems, transformation tools and analytics applications.

Metadata and business meaning connect that foundation to an agent's task. A [data catalog](/resources/catalog-service) can help discover assets, ownership and lineage. A [semantic layer](/resources/semantic-layer) can make metrics, dimensions, time rules and valid joins available through a defined query path. An [ontology](/resources/ontology) can represent business concepts and relationships; the supported reasoning and calculation capabilities depend on the implementation.

These capabilities work together. Finding a table does not establish the correct metric, and retrieving a definition does not establish permission to execute a query. Teams need to connect discovery, meaning and authorized execution explicitly.

### Agent Infra

Agents also need an operating environment. Inference infrastructure serves models; sandboxes provide execution environments; memory supports information retained across tasks or sessions; observability captures agent activity for investigation and evaluation.

Choose these capabilities around the task. Memory needs an update and deletion policy as well as a retrieval path. A sandbox needs a defined isolation boundary and resource limits. A trace needs enough context to explain a result without unnecessarily retaining sensitive data. The [Agent Memory guide](/resources/agent-memory#memory-guide-title) examines retention, retrieval and cross-agent use in more detail.

## Governance, validation and human collaboration

These concerns span the workflow, from choosing context to returning an answer or applying a change.

**Governance** connects the caller's identity to allowed tools, data and actions. A team should test what the agent can read, query and modify separately. For an MCP connection, the [protocol's authorization specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) describes authorization for HTTP-based transports; the data system still needs to enforce the intended access policy.

**Validation** checks whether an action or answer meets the task's requirements. For analysis, that includes metric definitions, grain, filters, time rules, joins, data freshness and actual results. For engineering work, it includes tests, changes to downstream outputs and a workable recovery path.

**Human collaboration** gives business owners, engineers and users a way to resolve ambiguity and review consequential actions. An agent can prepare a proposal or show supporting evidence before a person approves a change. Corrections can inform future work when they are reviewed and maintained as reusable knowledge.

## A practical example from question to evidence

Consider a request for completed-order value by region. A useful workflow can make each decision inspectable:

1. **Clarify the definition.** Confirm which orders count, which time field to use, the reporting period and the unit of measurement.
2. **Find maintained context.** Discover the relevant model, metric, dimensions and permitted relationships, together with their owner and revision where available.
3. **Plan the query.** Select an authorized interface and identity, and decide which definitions and filters the request requires.
4. **Execute and inspect.** Capture the request or generated SQL, actual result, errors and data freshness.
5. **Validate and explain.** Compare with an independently checked result, examine joins and exclusions, and return the answer with its supporting evidence.

The site's [interactive semantic-layer example](/semantic-layer-example) uses fictional orders and order items to expose one common failure. Its default calculation returns **400 sample units at order grain**; summing across expanded item rows returns **920**. Both calculations can run, but they answer different questions because the join changes how often order values are counted.

You can inspect the data and SQL, change filters and time rules, and see which rows contribute. This provides a concrete acceptance task: can an agent identify and explain the difference, use the intended definition and retain evidence for its answer?

## How to start with an existing data platform

Start with one bounded workflow and a result that a person can independently verify. A recurring analytical question, a model documentation task or a pipeline investigation can provide a useful first scope.

- **Define the task and decision owner.** Record what a correct result means, what is ambiguous and when a person should review the work.
- **Expose the required context.** Maintain the relevant schemas, business definitions, relationships and examples with a clear update process.
- **Provide a constrained execution path.** Begin with the access and actions the task needs, then test allowed and denied requests using the actual identity.
- **Retain useful evidence.** Keep the definition, request, query, result and failure details needed to reproduce or review the work, with suitable retention controls.
- **Evaluate changes before expanding the scope.** Repeat result and permission checks when a model, metric, tool or workflow changes. Add write actions when their review and recovery paths are ready.

The community's [evaluation framework](/blog/agentic-data-stack-evaluation-framework) provides a broader set of questions about interfaces, versioning, latency, scalability and reliability.

## Explore the stack by capability

Use the [category map](/stack) to understand responsibilities, the [tool directory](/agentic-data-tools) to explore implementations and [tool comparison](/compare-tools) to examine documented capabilities side by side. Check availability labels and the cited product documentation when planning a trial: a preview or development feature has a different readiness boundary from a generally available one.

For concrete practice, continue with the [semantic-layer guide](/resources/semantic-layer#semantic-guide-title), [Agent Memory guide](/resources/agent-memory#memory-guide-title) or [Hangzhou meetup recap](/events/hangzhou/2026/recap).

[Subscribe to the biweekly digest](/newsletter) for developments and practical insights across data agents, business context and data infrastructure.
