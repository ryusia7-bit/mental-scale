# Mental Scale MVP Draft

## Working Assumption

This draft assumes `mental-scale` is a lightweight product for helping users
record their daily mental state with a simple score, short tags, and an
optional note, then review their recent trend over time.

If the product direction changes, this document should be updated first before
we shape the application code around it.

## Product One-Liner

`mental-scale` helps a user answer one simple question each day:

"How am I doing today?"

## Problem

Many people notice their mood only when it becomes overwhelming.
They often do not have a low-friction way to:

- check in quickly
- notice changes across days or weeks
- connect a mood shift to routines, stressors, or habits

## Primary User

The first target user is an individual user who wants a private, low-effort
daily check-in tool, not a full mental health platform.

## MVP Goal

Ship the smallest useful version that lets one user:

- create a daily mental-state entry in under 30 seconds
- review recent entries in a simple timeline
- spot basic changes in trend over time

## Core MVP Features

### 1. Quick Check-In

The user can save an entry with:

- a score, for example `1` to `10`
- one or more mood tags
- an optional short note
- a timestamp

### 2. Recent History

The user can review the latest entries in reverse chronological order.

### 3. Basic Trend View

The user can see a simple trend of recent scores, such as:

- average score over the last 7 days
- highest and lowest recent entries
- a small chart or summary line

### 4. Edit or Delete an Entry

The user can correct recent entries without friction.

## Non-Goals for MVP

These are intentionally out of scope for the first release:

- social features
- therapist or clinician dashboards
- AI advice or coaching
- diagnosis or medical claims
- habit automation
- reminders and notification systems
- multi-user collaboration
- complex analytics

## First User Flow

1. The user opens the app.
2. The app shows today's check-in form first.
3. The user selects a score.
4. The user adds tags and an optional note.
5. The user saves the entry.
6. The app immediately shows updated recent history and the latest trend.

## Data Model Draft

### Entry

- `id`
- `score`
- `tags`
- `note`
- `createdAt`
- `updatedAt`

## MVP Success Criteria

The MVP is good enough when:

- a user can create, edit, and delete entries
- entries persist reliably
- the latest 7 to 30 days are easy to review
- the UI feels faster than writing in a notes app

## Recommended First Build Slice

The first implementation slice should include:

- one check-in form
- one entry list
- one small trend summary
- local persistence

This keeps the first version testable before adding authentication, cloud sync,
or richer analytics.

## Suggested Technical Direction

If we keep moving without a new stack decision, a solid default is:

- web app first
- TypeScript
- React or Next.js
- local persistence for v1, then a database once the flow feels right

## Immediate Next Tasks

1. Choose the first stack.
2. Build the entry form and save action.
3. Show saved entries below the form.
4. Add a simple 7-day average summary.
5. Commit the first vertical slice.
