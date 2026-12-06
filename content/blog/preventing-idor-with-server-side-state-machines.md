---
title: "Stop Trusting the Client: Preventing IDOR in Marketplace Bookings with State Machines"
description: "How KaamMitra enforces booking transitions on the server with ownership checks and dual-party OTPs — and why every marketplace should do the same."
date: 2026-10-29
tags: ["Security", "Node.js", "Marketplaces", "Architecture"]
category: "Security"
project: "kaammitra"
cover: ["#f59e0b", "#ef4444"]
---

If your app has a request like `PATCH /bookings/123 { "status": "completed" }`, you may have a serious security bug. It's one of the most common flaws in marketplace apps — and one of the easiest to exploit.

When I built **KaamMitra**, a Bharat-first marketplace connecting verified blue-collar professionals with local customers, I designed the booking flow so that this class of bug simply can't happen. Here's the approach.

## The problem: IDOR and client-trusted state

**IDOR** (Insecure Direct Object Reference) happens when a server acts on an object ID from the request without checking that the user is allowed to touch that object. Combine that with a client that sends its own status flags, and anyone can:

- Mark someone else's booking as completed.
- Skip steps — jump straight from "requested" to "paid".
- Cancel a competitor's jobs by guessing IDs.

The root cause is the same: **the server trusts the client to describe what should happen.**

## The fix: a server-side finite state machine

In KaamMitra, a booking can only move along defined edges:

```text
Requested → Assigned → Started → Completed → Verified
         ↘ Cancelled
```

The client never sends a new status. It sends an **intent** — "start this job", "complete this job" — to a single endpoint:

```text
POST /bookings/:id/transition  { "action": "start", "otp": "4821" }
```

The server then runs four checks, in order:

1. **Verify identity.** Decode the JWT and read `sub` — never a user ID from the body.
2. **Verify ownership.** Load the booking and assert that this user is the customer or the assigned worker for *this* booking.
3. **Verify the transition.** Look up `(currentState, action)` in the transition table. If the edge doesn't exist, reject with `409 Conflict`.
4. **Verify proof.** For start and completion, require a one-time password held by the *other* party.

Only when all four pass does the server write the new state — and an audit log entry recording who, what and when.

## Why dual-party OTPs?

A worker can't mark a job "started" without the customer's OTP, and can't mark it "completed" without a second one. That makes fake completions impossible without both people present, which protects payouts and builds trust in the platform.

## Role-based access on top

KaamMitra has three roles — Customer, Worker and Admin. RBAC decides *which actions* a role may attempt; the state machine decides *whether this action is valid right now*; the ownership check decides *whether this user may act on this object*. Each layer catches mistakes the others might miss.

## Takeaways for any product

- Never accept a raw status from the client. Accept actions, and validate them.
- Always derive the user from the verified token, not from the request body.
- Keep transitions in one table so they're easy to review and test.
- Log every state change. When something goes wrong, you'll want the history.

This thinking comes from my background in applied cryptography research at DRDO, where the default assumption is that every input is hostile. If you run a marketplace, booking or fintech product and want a second pair of eyes on your access control, [talk to us](/contact).
