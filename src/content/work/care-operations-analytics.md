---
# Sample engagement write-up. Clients are described by industry, region and size, never named
# without written permission. Replace the metrics with your real results before launch.
title: Daily operations analytics for a 30-facility nursing care operator
summary: Facility managers got last month's numbers halfway through this month. We connected kintone, freee and SmartHR to BigQuery and gave every facility a daily view of occupancy, staffing and overtime, plus a weekly staffing forecast.
order: 6
featured: false
client:
  descriptor: Nursing care and home-care operator
  industry: Healthcare
  region: Japan
  location: Osaka and Hyogo
  size: 30 facilities
services: [data]
platform: Google Cloud + Looker Studio
duration: 12 weeks
team: Engagement lead, data engineer, analytics engineer
cover: ../../assets/photos/hands-care.jpg
coverAlt: A younger person's hands gently holding an older person's hands
metrics:
  - value: Daily
    label: facility reporting, previously monthly
  - value: −22%
    label: overtime hours across facilities within six months
  - value: 10 days
    label: of monthly HQ reporting work removed
flow:
  - label: kintone
    detail: Care records, occupancy, incidents
  - label: freee and SmartHR
    detail: Accounting, shifts and staff records via APIs
  - label: BigQuery + dbt
    detail: Facility-level models, nightly refresh
  - label: Staffing forecast
    detail: Occupancy and care levels, by week
  - label: Looker Studio
    detail: Facility, region and HQ dashboards
stack:
  - kintone REST API
  - freee API
  - SmartHR API
  - Cloud Run
  - BigQuery
  - dbt
  - Python
  - statsforecast
  - Looker Studio
---

## The situation

The operator runs group homes, day services and home-care offices across the Kansai region. Care records and occupancy lived in kintone apps, accounting in freee, and staff and shift data in SmartHR. Each month, HQ staff exported all three into Excel to build facility reports, which arrived in the middle of the following month. By then, a facility that had been short-staffed for weeks had already paid for it in overtime and agency costs.

## What we built

Pipelines on Cloud Run pull from the kintone, freee and SmartHR APIs every night into BigQuery, where dbt models them into facility-level tables for occupancy, care hours, staffing ratios, overtime and revenue. Personal information is pseudonymized on the way in, and access follows the company's roles: facility managers see their own facility, regional managers see their region.

Looker Studio dashboards give each facility a daily view, and a weekly staffing forecast based on occupancy and care levels shows where shifts will run short before they do.

## Results

Facility managers now see yesterday's numbers every morning instead of last month's. Overtime came down as rosters were adjusted earlier, and HQ no longer spends the first ten days of every month assembling reports.
