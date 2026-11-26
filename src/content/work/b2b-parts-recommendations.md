---
# Sample engagement write-up. Clients are described by industry, region and size, never named
# without written permission. Replace the metrics with your real results before launch.
title: Reorder and cross-sell recommendations for a 40,000-part B2B catalog
summary: Customers of a specialty fastener maker reordered by phone and rarely found related parts or substitutes. We cleaned up the catalog with an LLM pipeline and built a recommender that powers the B2B ordering portal and gives reps a next-best-product list in HubSpot.
order: 7
featured: false
client:
  descriptor: Specialty fastener manufacturer and distributor
  industry: Manufacturing
  region: United States
  location: Illinois
  size: ~150 employees
services: [genai, data]
platform: HubSpot + Shopify B2B
duration: 12 weeks
team: Engagement lead, ML engineer, data engineer
cover: ../../assets/photos/fasteners.jpg
coverAlt: A close-up of a pile of brass-colored screws
metrics:
  - value: +14%
    label: average order value on the B2B portal
  - value: +9%
    label: repeat orders placed online within two quarters
  - value: 40k
    label: SKUs covered, long tail included
flow:
  - label: Catalog cleanup
    detail: LLM extracts thread, length, material, finish
  - label: Order history
    detail: ERP orders, portal sessions, HubSpot activity
  - label: Recommender
    detail: Retrieval model + LightGBM ranking
  - label: Shopify B2B portal
    detail: Reorder lists, often bought with, substitutes
  - label: HubSpot
    detail: Next-best products on each company record
stack:
  - Claude
  - Shopify B2B
  - HubSpot
  - BigQuery
  - Python
  - PyTorch
  - LightGBM
  - Vertex AI
  - Cloud Run
---

## The situation

The company makes specialty fasteners and distributes a wider MRO catalog of about 40,000 parts to manufacturers and contractors. Most customers reorder the same items, often by phone, and rarely discover related parts or approved substitutes when something is out of stock. Product data didn't help: the same thread size or finish was written five different ways.

## What we built

First, the catalog. An LLM pipeline normalized product descriptions into structured attributes (thread, length, material, finish, standard), with low-confidence cases sent to the product team for review. That made it possible to recommend true equivalents and substitutes, not just popular items.

Then the recommender: a retrieval model trained on order history and portal behavior, followed by a ranking model that accounts for customer segment, recency and stock. It powers reorder lists, "often bought with" suggestions and in-stock substitutes in the Shopify B2B portal. A nightly sync writes each account's next-best products to its HubSpot company record, so reps have them in front of them on the call.

## Results

Average order value on the portal went up, more customers placed repeat orders online instead of by phone, and reps have a reason to call that isn't a price list.
