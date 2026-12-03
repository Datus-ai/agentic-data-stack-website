---
contentType: practice
stackBlocks: ["semantic-layer", "data-context-store"]
title: "Helping Agents Understand Business: Datus Semantic Layer Practice"
description: "A Hangzhou talk write-up on business knowledge, semantic models and ontology as reusable context for data agents."
date: "2026-12-01"
author: "Agentic Data Stack Community"
tags: ["Talk write-up", "Semantic Layer", "Hangzhou"]
image: "/images/events/hangzhou-2026/hejingke.jpg"
---

**Speaker: Joanna (Jingke) He · Product Marketing Manager, Datus**  
**Event: Agentic Data Stack Hangzhou · November 28, 2026**

This article summarizes the approach and examples in the speaker's slides.

![Joanna (Jingke) He presenting in Hangzhou](/images/events/hangzhou-2026/hejingke.jpg)

[Read the event recap](/events/hangzhou/2026#recap) · [Request the complete slides](/resources/events/hangzhou/2026)

## Query access is only the beginning

An agent connected to a database can produce queries quickly. It may still need a business expert to explain definitions, correct metric logic and check conclusions. The talk describes the resulting imbalance: a minute of agent analysis can create ten minutes of human debugging.

The proposed response is to turn repeated explanations into maintained context that people and agents can reuse. Useful knowledge already exists in documentation, data dictionaries, historical SQL, query comments, reports and existing models. Making it reusable requires distinguishing explanation, calculation and conceptual relationships.

## Three complementary kinds of context

### Knowledge documents preserve reasoning

Documents explain concepts, analytical approaches, rules and their scope. In the talk's running example, understanding recovery involves comparing observations with an individual's baseline and withholding conclusions when evidence is insufficient. These explanations guide interpretation without replacing a precise metric definition.

### Semantic models define calculations

A semantic model connects metrics to tables, fields and calculation logic. The average resting-heart-rate example specifies the aggregation and unit, and also checks the number of valid observation days. Missing observations must not silently become zeroes.

That structure allows agents to reuse an agreed definition rather than infer a calculation from column names each time a question arrives.

### Ontology connects concepts and evidence

The recovery example connects sleep, resting heart rate, training load and overnight HRV as relevant observations. An agent can follow those relationships to locate evidence and then query the corresponding semantic metrics.

The slides distinguish relationships from causation: a conceptual connection does not justify an automatic diagnosis. This boundary matters when an agent explains its findings.

## From a business concept to a queryable rule

A high-load-day example shows how a concept can extend an existing concept and add classification conditions. In the demonstration, a source condition and a load-ratio condition define the classification; DOSI compiles the rule into query conditions.

This is a rule in the demonstration model, not a universal training threshold. Its meaning depends on its source, explanation and intended scope.

## Connecting observations to decisions

The talk uses running records and a half-marathon goal to connect three questions: what is happening, which changes matter, and what action should follow?

The example organizes athletes and training records alongside capacity, load and recovery observations, goal progress and recommendations. Metrics supply evidence, conceptual relationships connect it, and rules help check the conditions for a conclusion. Training recommendations remain subject to human confirmation.

## A starting point for teams

Begin with the knowledge and analytical logic already available. Define the source, unit, calculation and missing-data handling for key metrics. Then add relationships and rules where business questions require evidence across several concepts.

Documents preserve reasoning, semantic models define calculations, and ontology connects concepts to evidence. Their usefulness depends on maintenance and validation against real questions.

[Request the Hangzhou slide collection](/resources/events/hangzhou/2026)
