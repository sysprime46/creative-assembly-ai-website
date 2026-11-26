---
# Sample engagement write-up. Clients are described by industry, region and size, never named
# without written permission. Replace the metrics with your real results before launch.
title: Patient messages sorted and drafted before staff open the inbox
summary: A multi-specialty clinic group was falling behind on portal messages. An assistant built on HIPAA-eligible AWS services now sorts every message, drafts replies to routine requests for staff approval and puts clinical questions in front of nurses first.
order: 3
featured: true
client:
  descriptor: Multi-specialty clinic group
  industry: Healthcare
  region: United States
  location: Texas
  size: 14 locations
services: [genai, automation]
platform: AWS + Amazon Bedrock
duration: 12 weeks
team: Engagement lead, AI engineer, integration engineer, clinical informatics advisor
cover: ../../assets/photos/clinician-laptop.jpg
coverAlt: A clinician typing on a laptop next to a stethoscope
metrics:
  - value: −58%
    label: median time to first reply on patient messages
  - value: 9,500
    label: messages handled each month
  - value: 6 hrs
    label: of front-desk time back per location, per week
flow:
  - label: Patient portal and SMS
    detail: Messages from the EHR inbox
  - label: Triage classifier
    detail: Intent, urgency, red-flag symptoms
  - label: Drafting agent
    detail: Claude on Amazon Bedrock, clinic policies
  - label: EHR via FHIR R4
    detail: Appointments, refills, referral status
  - label: Staff review queue
    detail: Approve, edit or escalate to a nurse
stack:
  - Amazon Bedrock
  - Claude
  - AWS Lambda
  - AWS Step Functions
  - Amazon Comprehend Medical
  - FHIR R4 APIs
  - PostgreSQL + pgvector
  - Langfuse
---

## The situation

The group's 14 clinics share one EHR and one patient portal. Portal messages, refill requests and texts landed in shared inboxes that front-desk staff and nurses worked between appointments. On busy days replies took more than a day, routine requests buried clinical ones, and overtime kept climbing.

## What we built

An assistant that reads every incoming message before staff do. A classifier sorts messages by intent (scheduling, refills, billing, records, clinical) and flags red-flag symptoms for immediate nurse review, using rules the clinical team wrote and owns. For routine requests, a drafting agent built on Claude in Amazon Bedrock checks the EHR through FHIR APIs (upcoming appointments, active prescriptions, referral status) and writes a reply grounded in the clinic's own policies.

Nothing reaches a patient until a staff member approves it. Everything runs in the group's own AWS account on HIPAA-eligible services covered by its Business Associate Agreement, with PHI redacted from logs and every draft, edit and approval recorded.

## Results

Median time to first reply fell by more than half, and nurses now see clinical messages at the top of the queue instead of somewhere in the middle. Front-desk staff spend the time they got back on the phones and at check-in.
