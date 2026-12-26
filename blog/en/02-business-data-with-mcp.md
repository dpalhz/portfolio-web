---
date: 2026-12-11
---

# Giving an AI assistant business data it can rely on

Ask a smart new hire, "How many sales did we close this month?" and they can still get it wrong if nobody told them that a sale only counts once it's paid. An AI assistant connected to company data has the same problem. I built an MCP service that gives it that context, along with a safe way to fetch the data.

## Why I don't let the AI write its own queries

The easiest way to connect an AI to a database is to give it access and let it write SQL from the user's question. The problem is that it doesn't know the business rules that aren't written in the tables. For example, that a sale only counts once it's paid, or that cancelled records are still sitting in the database. The query looks right, it returns rows, and the answer is still wrong. It's even riskier if the query can change data, because that kind of damage is hard to prevent and hard to clean up.

So I used tools with defined inputs instead. The business rules live in code, where I can review and test them. The AI picks which tool to call and with what inputs, but the code decides how the data is read.

Think of it this way: instead of handing a new hire the keys to the warehouse, you put them at a service counter. They fill in a request form, and staff who already know the rules go and get the goods.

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

## From a question to a tool call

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

1. **Figure out the data first.** The assistant starts with a catalog that explains the kinds of business data, how they relate, and which tools and filters it can use. The catalog uses the same definitions as the tools, so anything described there can actually be run.
2. **Ask for something specific.** A search tool returns matching records, say every invoice still unpaid from last month, one page at a time. If more detail is needed, a detail tool fetches the full picture for a single record. Every tool has clear inputs, and the results come back as fields the assistant can use directly in its answer.
3. **Take only what's needed.** With field selection and pagination, the assistant only pulls the data it needs. If that's not enough, it just calls again.

## The hard part was business context

Building the read engine was the relatively easy part. The hard part was explaining the business so the AI understands it the way the team does: what each kind of data means, how documents connect, and which filter answers which question. When the context was unclear, the AI picked the wrong tool or gave an answer that sounded convincing but was wrong. Because the catalog descriptions and the tool definitions come from one source, fixing a description also fixes the tool. The two never drift apart.

## Making it easy to add more

I wanted to add tools without rebuilding search and pagination for every domain. The shared read engine already takes care of that. A new domain only needs to supply its data definitions and filters. If a case needs special logic, it gets its own tool.

The service is stateless, so any replica can handle the next request. Adding replicas adds capacity to the service, but the database is still shared. That's why every query also has a time limit and a cap on how many results it returns.

So far, more than 30 tools run on this design. Adding a new one now mostly comes down to deciding what data it can read and what the result should look like.

## What it's used for

For now, it's used internally to track down missing data, help with reconciliation, run quick analytics, and look up general information. Compared with a UI or a dashboard, the assistant can combine and aggregate data however the question needs, instead of being limited to views someone built in advance.

## Where access is checked

The server knows who is asking, decides which tools they can see, and checks access again when a tool runs. Queries are automatically limited to the data that person can read, and sensitive fields can be hidden or masked according to policy. So the AI can ask for anything, but the service decides what comes back.

## What I took away

With an AI assistant, how good the answer is depends more on the context and limits you give it than on how smart the model is. Most of my time went into explaining the business clearly, not into writing query code.
