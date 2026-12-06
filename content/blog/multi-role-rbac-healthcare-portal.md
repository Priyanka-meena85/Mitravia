---
title: "Designing a 5-Portal Clinic System: RBAC, Kiosk Isolation and Patient Privacy"
description: "Lessons from building AroClin — a multi-speciality clinic platform with Patient, Doctor, Reception, TV Board and Admin portals that never leaks patient data."
date: 2026-10-08
tags: ["Healthcare", "RBAC", "PWA", "Firebase"]
category: "Case Study"
project: "aroclin"
cover: ["#22d3ee", "#6366f1"]
---

A clinic looks simple from the outside: patients book, doctors consult, reception manages the queue. Underneath, it's one of the hardest permission problems in web development — because the same data has to appear in five very different places, with very different privacy rules.

**AroClin** is a multi-speciality clinic and OPD platform I built with five role-isolated portals: **Patient, Doctor, Reception, TV Board and Admin**. Here's how it's designed.

## Five audiences, one source of truth

| Portal | Who uses it | What they can see |
| --- | --- | --- |
| Patient | Anyone booking | Their own bookings and tokens |
| Doctor | 8 specialists | Their own queue and patient notes |
| Reception | Front desk | All queues, walk-ins, check-ins |
| TV Board | Waiting room screen | Token numbers only |
| Admin | Clinic owner | Everything, plus settings and reports |

The data is the same — appointments and queues — but every portal needs a different slice of it.

## The hardest one: the waiting-room TV

The TV board is a public screen. Anyone in the waiting room can see it, and it runs unattended all day. If it were just another logged-in staff view, a curious visitor could open the browser and see names, phone numbers and symptoms.

So the TV board is treated as a **kiosk**: a read-only session that can only receive token numbers and doctor rooms. Patient Firebase sessions are kept completely separate from staff routes protected with **JWT and CSRF tokens**, and the kiosk receives a stripped-down projection of the queue. Even if someone tampered with the screen, there is no patient PII for it to reveal.

## Triage that patients actually use

Most clinic sites have a long booking form. AroClin uses **1-tap symptom triage**: the patient taps what's wrong and is routed to the right specialist among 8 doctors. The flow is **bilingual in English and Hinglish**, because that's how many patients in India actually speak and search.

## Never miss a patient

- **WhatsApp booking confirmations** reach patients on the app they already check.
- A **24/7 AI receptionist** answers common questions out of hours.
- **Missed-call voice callback** means a patient who can't get through is called back instead of lost.

## Offline-first with a PWA

Clinics in smaller towns often have patchy internet. AroClin is an installable **Progressive Web App**: reception can keep working through short outages and sync when the connection returns.

## What any business can learn from this

You don't need to run a clinic for these lessons to apply:

1. **List every audience** before you design screens, and write down what each one may see.
2. **Treat public screens as hostile.** Give them the minimum data, through a separate channel.
3. **Meet users where they are** — their language, their messaging app, their network.

If you're building a portal with multiple roles — clinics, schools, coaching institutes, franchises — [book a demo](/book-demo) and see AroClin running live.
