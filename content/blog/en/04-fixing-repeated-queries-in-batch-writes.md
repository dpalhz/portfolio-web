# Reducing database work in batch writes

When we first needed a batch endpoint, reusing the single-item write flow was a reasonable way to ship on a tight deadline. The validation and business rules already lived there, and reusing them kept the first version small. When I came back to improve it, I needed to keep those rules while reducing the work sent to the database.

## Where the work piled up

I found it through monitoring. We track API latency with tools such as SigNoz and treat any endpoint slower than one second as slow, with the goal of keeping every endpoint under that. This batch endpoint was on the list.

The endpoint called the existing write flow once per item. That brought its lookups along every time. With a small batch, you barely notice. But every extra item added another round of queries, so the query count, and the response time with it, grew linearly with the batch size. That happened even when most items pointed to the same reference data. It's the classic N+1 problem.

There was a second cost: the initial read loaded related records the batch didn't use. The database still had to fetch those rows, send them back, and let the application process them. The extra reads added up before the first write.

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

I traced which lookups genuinely had the same answer across items, which checks depended on the item, and which writes had to succeed together. Moving a lookup out of a loop is safe only when its result still means the same thing for each item that reuses it. The same care applies to moving work before or after a transaction.

I used three scenarios to reason about the change: a valid batch, an item that fails validation, and a write that fails partway through. In each one, the questions are the same: which records get saved, what error does the caller see, and when should follow-up work run? Those answers define the behavior the optimization needs to preserve.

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

- **Fetch the data the operation uses.** I narrowed the read to the required fields and relations. Optional lookups run when their results are needed.
- **Move shared lookups out of the loop.** I collected the distinct references across the batch and fetched them together. Validation still runs for each item, so an error can point to the input that needs fixing.
- **Group the writes.** I prepared the rows first, then grouped related inserts inside a transaction. Follow-up work runs after commit.

## Why groups, not one giant insert

Once the rows are ready, it's tempting to send them all in a single statement. The main reason I didn't is the parameter limit. Every value in an insert counts as a parameter, and PostgreSQL caps a single statement at 65,535 of them. Multiply rows by columns and a big batch can hit that cap and fail outright.

Splitting the rows into fixed-size groups also helps in two other ways:

- **Memory stays predictable.** The app builds one group at a time instead of one huge statement, and the database parses a statement of known size.
- **Each statement stays short.** A single massive insert can run into a statement timeout. Several medium inserts each finish well within it.

Think of a delivery truck with a weight limit. You don't pack everything into one trip and hope it fits. You load it up to the limit and go again.

## Why I didn't add an index

Adding an index is often the first fix people reach for when an endpoint is slow. Here it would have made things worse. The slow part was writing, and every inserted row already has to update the table's indexes. One more index means more work on every insert. An index also doesn't remove the round trips: if the app runs the same lookup for every item, each lookup gets faster, but it's still a separate trip to the database.

So I changed how the endpoint reads and writes instead. Shared lookups run once per batch, and grouped inserts cut down the number of write requests.

## What I took away

Start from the measurement and find where the time actually goes before picking a fix. An index helps reads, but on a write-heavy path it adds cost.
