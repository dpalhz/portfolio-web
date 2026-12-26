---
date: 2026-12-25
---

# Reducing database work in batch writes

When we first needed a batch endpoint and the deadline was tight, reusing the single-item write flow made sense. The validation and business rules were already there, so the first version shipped quickly. When I came back to improve it, the challenge was cutting the database load without changing the rules users already depended on.

## Where the work piled up

Monitoring is what surfaced it. We track API latency with tools like SigNoz. Anything slower than one second counts as slow for us, since the goal is to keep every endpoint under that. This batch endpoint was one of them.

It turned out the endpoint called the old write flow for every item, along with all the queries inside it. With a small batch, you barely notice. But every extra item added another round of queries, so the query count and the response time grew linearly with the batch size, even though most items used the same reference data. It's the classic N+1 problem.

There was one more cost: the first read also loaded related data that wasn't used. The database still had to fetch and send those rows, and the app still had to process them. All of that happened before the first insert.

It's like going to the store once for every item on your shopping list. The store is close, so each trip is quick, but ten items still means ten trips. The fix is to write the whole list first and go once.

```mermaid
sequenceDiagram
  accTitle: Database trips before and after the change
  accDescr: Before, the endpoint looked up reference data and inserted a row once per item, so the number of trips grew with the batch. After, it loads shared references once and writes rows in groups.
  participant API as Batch endpoint
  participant DB as Database
  rect rgb(74, 35, 48)
  Note over API,DB: Before: one round per item
  loop For each of N items
    API->>DB: Look up reference data
    API->>DB: Insert one row
  end
  end
  rect rgb(25, 69, 83)
  Note over API,DB: After: work at batch scope
  API->>DB: Load all shared references once
  API->>DB: Insert rows in groups
  end
```

## What I checked before changing it

First, I mapped out which lookups returned the same result for every item, which checks depended on the individual item, and which writes had to succeed together. A query is only safe to move out of the loop if its result really applies to every item that uses it. The same goes for moving work before or after a transaction.

Then I used three scenarios as a guide: a batch where everything is valid, one item that fails validation, and a write that fails halfway through. For each one, the questions are the same: which records get saved, what error does the caller see, and when can follow-up work run? Those answers must not change after the optimization.

## How I changed the batch

```mermaid
flowchart TD
  accTitle: Database work in an optimized batch write
  accDescr: The service reads the fields the batch needs, loads shared references once, validates each item, and writes records in groups inside one transaction.
  Input["Receive a batch of items"] --> Projection["Read the required fields and relations"]
  Projection --> Shared["Load shared reference data"]
  Shared --> Validate["Validate and prepare each item"]
  Validate --> Write[("Write records in groups")]
  Write --> FollowUp["Run follow-up work after commit"]
  classDef read fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef persist fill:#194553,stroke:#5eead4,color:#ecfeff
  class Projection,Shared read
  class Write persist
```

- **Fetch only what's used.** I limited the read to the fields and relations the batch actually needs. Extra lookups only run when their result is needed.
- **Take shared lookups out of the loop.** I collected every unique reference across the batch and fetched them all at once. Validation still runs per item, so an error still points to the item that's wrong.
- **Group the writes.** I prepare all the rows first, then group related inserts inside one transaction. Follow-up work only runs after commit.

## Why groups, not one giant insert

Once all the rows are ready, the temptation is to send them in one statement. The main reason I didn't is the parameter limit. Every value in an insert counts as a parameter, and PostgreSQL caps a single statement at 65,535 of them. Multiply rows by columns, and a big batch can go past that limit and the query fails.

Splitting the rows into fixed-size groups also helps in two other ways:

- **Memory stays under control.** The app builds one group at a time instead of one giant statement, and the database handles statements of a predictable size.
- **Each statement stays short.** One huge insert can hit the statement timeout. Several medium-sized inserts each finish well before that limit.

Think of a delivery truck with a weight limit. You don't pile everything into one trip and hope it fits. You load it up to the limit, send it, and go again.

## Why I didn't add an index

Adding an index is usually the first fix that comes to mind when an endpoint is slow. Here, it would have made things worse. The slow part was writing, and every inserted row already has to update every index on the table. Another index means more work on every insert. An index also doesn't remove the round trips. If the app runs the same lookup for every item, each lookup gets faster, but it's still a separate trip to the database.

So what I changed was how the endpoint reads and writes its data. Shared lookups run once per batch, and grouped inserts cut down the number of write requests.

## What I took away

Start from the monitoring data and find out where the time actually goes before choosing a fix. An index helps reads, but when the load is on the write side, it only adds more work.
