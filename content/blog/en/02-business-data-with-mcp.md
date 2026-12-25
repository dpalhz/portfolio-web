# Scaling business data access with MCP

I built an MCP service that gives AI assistants a consistent way to discover business data, run approved queries, and return results within each caller’s access scope.

## The problem

An operational question can cross several application domains. An assistant asking which orders need follow-up has to know which records represent orders, which filters are available, and how to look up related information. As the number of tools grows, hand-written descriptions and one-off queries become harder to maintain consistently.

I split the service into discovery, typed tool contracts, and a shared read engine.

## The design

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

1. **Discover.** The assistant can ask the catalog what business records exist, what they mean, and which filters and relationships are available for the caller. The catalog uses the same definitions as the read tools, keeping discovery aligned with execution.
2. **Call a typed tool.** Search and detail tools take explicit inputs rather than free-form queries. For an order question, a search can return a page of matching records and a detail tool can retrieve only the records that need a closer look.
3. **Return a predictable result.** Tools return structured fields, requested relationships, and paging information. The assistant can summarize the returned facts and make follow-up calls as needed.

## Designing for more tools and larger datasets

A shared engine handles recurring read operations. Each new domain brings its own record definitions and allowed filters while reusing the search, detail, and paging behavior. Domain-specific tools can still express concepts the generic engine would miss.

I used pagination and field selection to keep results bounded. A tool only needs to return the fields and relationships relevant to the question. That reduces unnecessary data retrieval and keeps the assistant’s context smaller as the catalog grows.

The MCP service is **stateless across requests**. Any replica can handle the next tool call without needing the previous conversation. The read layer also puts a time budget on each query, because adding replicas does not remove pressure on the underlying data stores.

## Security boundary

Authentication establishes the caller before tool use. The server controls tool visibility, checks access again during execution, and applies the caller’s scope to the read. Sensitive fields are restricted or masked according to policy. Tool visibility helps the assistant discover valid options, while execution checks enforce access regardless of what the assistant requests.

I delivered more than 30 tools through this interface. The shared model made it possible to add capabilities without creating a separate architecture or permission model for every tool.
