---
# Sample engagement write-up. Clients are described by industry, region and size, never named
# without written permission. Replace the metrics with your real results before launch.
title: A close assistant that takes days out of month-end for 200 small-business clients
summary: An accounting and advisory firm spent the first week of every month categorizing transactions, reconciling accounts and chasing receipts. An agent working in QuickBooks Online and Xero now does the first pass, and accountants review the exceptions.
order: 5
featured: false
client:
  descriptor: Accounting and advisory firm
  industry: Financial services
  region: United States
  location: New Jersey
  size: ~120 staff
services: [automation, genai]
platform: QuickBooks Online + Xero
duration: 10 weeks
team: Engagement lead, AI engineer, accounting process analyst
cover: ../../assets/photos/tax-forms.jpg
coverAlt: Hands holding a blank tax form next to a calculator, notebook and laptop
metrics:
  - value: −45%
    label: accountant hours per client close
  - value: 3 days
    label: earlier close for most clients
  - value: 92%
    label: of transactions categorized correctly on the first pass
flow:
  - label: QuickBooks Online and Xero
    detail: Bank feeds, ledgers, attachments via official APIs
  - label: Categorization agent
    detail: Firm rules first, then LLM with confidence scores
  - label: Reconciliation checks
    detail: Matches, duplicates, unusual amounts
  - label: Client follow-ups
    detail: Drafted requests for missing documents
  - label: Review queue
    detail: Accountants approve, every change logged
stack:
  - QuickBooks Online API
  - Xero API
  - Claude
  - MCP servers
  - Temporal
  - PostgreSQL
  - FastAPI
  - Microsoft 365
---

## The situation

The firm keeps the books for about 200 small businesses (restaurants, contractors, medical practices) split between QuickBooks Online and Xero. Every close followed the same routine: categorize the month's bank transactions, reconcile accounts, look for anything that seemed off, and email clients for the receipts that were missing. Senior accountants spent their time on work juniors could have checked, and closes slipped into the second week.

## What we built

A close assistant that connects to each client's ledger through the official QuickBooks Online and Xero APIs, exposed to the agent as MCP tools with read access by default and narrowly scoped write access. For each client it applies the firm's existing rules first, then suggests categories for the rest with a confidence score and a one-line reason, using the client's own history as context.

It runs reconciliation checks, flags duplicates and unusual amounts, and drafts plain-English requests for missing documents, which accountants send from Outlook with one click. Low-confidence items and anything above an amount threshold go to a review queue. Every change is logged with who approved it, which keeps the firm's quality-control process intact. Temporal keeps month-long workflows running reliably through retries and approvals.

## Results

Accountants now spend their time on exceptions and advice instead of the first pass. Most clients close about three days earlier, and the firm has taken on new clients without adding to the bookkeeping team.
