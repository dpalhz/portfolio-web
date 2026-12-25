# Giving an AI assistant a reliable way to query business data

If you ask an assistant which orders need follow-up, it first has to know what counts as an order in the product, what it can filter by, and which records you can see. I built an MCP service to give it that information and a way to fetch the records.

## Why the assistant doesn't write its own queries

The easiest way to connect an AI to a database is to give it access and let it write SQL from the user's question. The catch is that it doesn't know the business rules that aren't written in the tables, like when an order actually counts as finished, or which records were cancelled but are still stored. The query looks fine and returns rows, but the answer is still wrong. It's worse if the query can change data, because that kind of damage is hard to prevent and hard to undo. With defined tools, those rules live in code I can review and test. The assistant chooses the tool and its inputs, but it never decides how the data is read.

It's the difference between handing a new hire the keys to the warehouse and putting them at a service counter. At the counter, they fill in a request form, and staff who know the rules go and get the goods.

```mermaid
flowchart LR
  accTitle: Free-form queries compared with defined tools
  accDescr: When the assistant writes its own SQL, it goes straight to the database and has to guess the business rules. With defined tools, the request goes through a tool with fixed inputs and a read engine that applies the business rules and access scope.
  subgraph Raw["AI writes its own SQL"]
    direction LR
    A1["AI assistant"] -->|Guesses the rules| D1[("Database")]
  end
  subgraph Tools["Defined tools"]
    direction LR
    A2["AI assistant"] -->|Tool and inputs| T2["Tool contract"]
    T2 --> E2["Read engine with rules and access"]
    E2 --> D2[("Database")]
  end
  classDef risk fill:#4a2330,stroke:#fca5a5,color:#fff1f2
  classDef safe fill:#194553,stroke:#5eead4,color:#ecfeff
  class A1,D1 risk
  class T2,E2 safe
```

## How a question becomes a tool call

```mermaid
flowchart TD
  accTitle: Permission-scoped MCP architecture
  accDescr: An AI assistant discovers tools and business concepts through MCP, then calls typed tools whose queries are scoped before returning structured results.
  AI["AI assistant"] --> MCP["MCP service"]
  MCP --> Catalog["Tool and data catalog"]
  MCP --> Policy["Typed tools and caller policy"]
  Policy --> Engine["Shared read engine"]
  Engine --> Source[("Authorized business data")]
  Engine --> Result["Structured results"]
  classDef contract fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef result fill:#194553,stroke:#5eead4,color:#ecfeff
  class Catalog,Policy contract
  class Result result
```

1. **Find the right data.** The assistant starts with a catalog that describes business records, their relationships, and the tools and filters it can use. The catalog uses the same definitions as the read tools, so the choices it describes match what the tools support.
2. **Ask for a specific result.** A search tool can return a page of matching orders. A detail tool can then fetch more information about a particular order. Each tool accepts defined inputs and returns fields the assistant can use in its answer.
3. **Limit what each call does.** Field selection and pagination let the assistant ask for the data it needs. If it needs more, it can make a follow-up call.

## The hard part was business context

Building the read engine was the straightforward part. The harder work was explaining the business so the assistant understood it the way the team does: what each record means, how documents connect, and which filter answers which question. When that context was vague, the assistant picked the wrong tool or gave an answer that sounded right but wasn't. Because the catalog descriptions and the tool definitions come from the same source, fixing a description also fixes what the tool supports, and the two never drift apart.

## What made it easier to grow

I wanted to add tools without rebuilding search and pagination for each domain. The shared read engine handles those parts. A new domain supplies definitions for its records and filters, and domain-specific tools cover cases that need their own logic.

The service is stateless across calls, so any replica can handle the next request. Adding replicas increases the service’s capacity to accept requests. The data store is still a shared resource, so reads also have a time budget and bounded results.

That design supported more than 30 tools on the same service. Adding the next tool mostly meant defining what it could read and how the result should look.

## How the team uses it

For now it's an internal tool. We use it to track down missing data, help with reconciliation, run quick analytics, and look up general information. Compared with a UI or a dashboard, the assistant can combine and aggregate data however the question needs, instead of being stuck with the views someone built in advance.

## Where access is enforced

The server identifies the caller, controls which tools they can discover, and checks access again when they run a tool. Queries are scoped to what that caller can read, and sensitive fields can be omitted or masked according to policy. The assistant can choose what to ask for. The service controls what it receives.

## What I took away

With an AI assistant, the quality of an answer depends less on how clever the model is and more on the context and limits you give it. Most of my time went into describing the business clearly, not into the query code.
