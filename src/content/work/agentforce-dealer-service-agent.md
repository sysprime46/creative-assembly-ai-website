---
# Sample engagement write-up. Clients are described by industry, region and size, never named
# without written permission. Replace the metrics with your real results before launch.
title: An Agentforce service agent that answers dealers in Japanese, around the clock
summary: Dealers of a Tokyo leasing company waited hours for answers on contract status and payoff quotes. An Agentforce agent in their partner portal now resolves most of those questions in seconds and hands the rest to staff with the full context attached.
order: 1
featured: true
client:
  descriptor: Equipment leasing and finance company
  industry: Financial services
  region: Japan
  location: Tokyo
  size: ~800 employees
services: [automation, genai]
platform: Salesforce Agentforce
duration: 16 weeks
team: Engagement lead, Salesforce architect, AI engineer, QA analyst
cover: ../../assets/photos/tokyo-marunouchi.jpg
coverAlt: Tokyo Station and the office towers of the Marunouchi business district
metrics:
  - value: 64%
    label: of dealer inquiries resolved without a hand-off
  - value: '< 1 min'
    label: to first response, down from about three hours
  - value: 2 FTE
    label: moved from routine lookups to credit review
flow:
  - label: Dealer portal
    detail: Experience Cloud, Japanese UI
  - label: Agentforce Service Agent
    detail: Topics, actions, guardrails
  - label: Grounding
    detail: Data 360 and Knowledge articles
  - label: Leasing core system
    detail: Contract status and payoff quotes via MuleSoft APIs
  - label: Service Cloud
    detail: Omni-Channel hand-off with transcript
stack:
  - Agentforce
  - Service Cloud
  - Experience Cloud
  - Data 360
  - Salesforce Knowledge
  - Prompt Builder
  - MuleSoft
  - Agentforce Testing Center
---

## The situation

The company finances industrial and office equipment through a network of several hundred dealers across Japan. Dealers phoned or emailed the dealer desk for the same handful of things: where a contract stood in review, the payoff amount for an early buyout, which documents were still missing. Twelve people spent most of their day on these lookups, and anything that arrived after 5 p.m. waited until the next morning.

Salesforce was already the system of record for dealers and cases, so the brief was simple: answer inside the existing partner portal, in Japanese, from the same data the dealer desk uses.

## What we built

An Agentforce Service Agent embedded in the dealer portal. We defined a small set of topics (contract status, payoff quotes, required documents, payment schedules) and gave the agent actions that call the leasing core system through the company's existing MuleSoft APIs, scoped so a dealer can only ever see its own contracts.

Policy answers are grounded in Salesforce Knowledge articles that the dealer desk rewrote with us in plain Japanese. Anything outside those topics, or any request to change a contract, goes to a person through Omni-Channel with the whole conversation attached, so dealers never have to repeat themselves.

Before launch we assembled a test set of 400 real dealer questions from past cases and ran it in Agentforce Testing Center on every change to topics, instructions or actions.

## Results

Within the first quarter, about two thirds of dealer inquiries were resolved without anyone on the dealer desk getting involved, and dealers could get answers outside office hours for the first time. Two people moved from routine lookups to credit review, where the backlog had been growing.
