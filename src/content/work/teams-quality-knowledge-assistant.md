---
# Sample engagement write-up. Clients are described by industry, region and size, never named
# without written permission. Replace the metrics with your real results before launch.
title: A Teams assistant that puts decades of quality records in front of every engineer
summary: A Tier-2 automotive supplier's quality knowledge lived on file servers, in SharePoint and in the heads of a few senior engineers. We built a Japanese-first assistant in Microsoft Teams on Azure OpenAI, grounded in those documents and respecting existing permissions.
order: 2
featured: true
client:
  descriptor: Precision components manufacturer (Tier-2 automotive supplier)
  industry: Manufacturing
  region: Japan
  location: Aichi Prefecture
  size: ~450 employees
services: [genai, automation]
platform: Microsoft 365 + Azure
duration: 14 weeks
team: Engagement lead, Azure AI engineer, Power Platform developer
cover: ../../assets/photos/laser-cutter.jpg
coverAlt: A laser cutting head cutting through sheet metal in a factory
metrics:
  - value: −70%
    label: time to find a past defect report or work standard
  - value: 1.2M
    label: pages indexed across file servers and SharePoint
  - value: Same day
    label: first 8D report draft, down from about two days
flow:
  - label: Microsoft Teams
    detail: Questions in Japanese or English
  - label: Copilot Studio agent
    detail: Sign-in with Entra ID
  - label: Azure AI Search
    detail: Hybrid search with security trimming
  - label: Azure OpenAI in Microsoft Foundry
    detail: Answers with citations, Japan East region
  - label: Power Automate
    detail: Drafts 8D reports into SharePoint for review
stack:
  - Microsoft Teams
  - Copilot Studio
  - Azure OpenAI (Microsoft Foundry)
  - Azure AI Search
  - Azure AI Document Intelligence
  - SharePoint
  - Power Automate
  - Entra ID
  - Azure Functions
---

## The situation

The plant machines and assembles precision parts for automotive and industrial customers, and works to IATF 16949. Decades of defect reports, work standards, inspection records and customer correspondence sat on Windows file servers and in SharePoint, much of it scanned PDFs and Excel sheets in Japanese. When a quality issue came in, engineers looked for similar past cases from memory, or by asking the two or three veterans who remembered them. Several of those veterans were close to retirement.

The company was already standardized on Microsoft 365 and Azure, and IT was clear that documents could not leave the tenant.

## What we built

An assistant inside Microsoft Teams, built with Copilot Studio and Azure OpenAI in Microsoft Foundry, running in the company's own Azure subscription in the Japan East region. Azure AI Document Intelligence turned scanned reports and drawing title blocks into searchable text. Azure AI Search indexes everything with document-level security trimming, so engineers only get answers from files they could already open.

Every answer cites its sources and links back to the original file. When a new quality incident is logged, a Power Automate flow assembles a first-draft 8D report from the complaint and the most similar past cases, and saves it to SharePoint for an engineer to review and complete.

## Results

Engineers now find relevant past cases in seconds instead of an afternoon, and first 8D drafts are ready the same day. The quality team uses the assistant in onboarding, so new engineers learn from the archive instead of waiting for time with a senior colleague.
