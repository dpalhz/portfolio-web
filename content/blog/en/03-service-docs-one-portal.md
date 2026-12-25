# Putting service documentation in one place

When I open an unfamiliar workflow, I want to know what it does, why it was built that way, and which design rules the code follows. I built a documentation portal that gives engineers one place to find those answers.

## Where the docs live

The teams working on a service are in the best position to explain its behavior. I kept the Markdown in each service repository so an engineer changing a workflow can review the implementation and its documentation together.

```mermaid
flowchart TD
  accTitle: Service-owned documentation, centralized reading
  accDescr: Each service packages its Markdown with the release. A common document interface supplies indexes and pages through an authorized gateway to one internal portal.
  A["Service A · versioned Markdown"] --> Contract["Common document interface"]
  B["Service B · versioned Markdown"] --> Contract
  C["Service C · versioned Markdown"] --> Contract
  Contract -->|Index and selected page| Gateway["Authorized gateway"]
  Gateway --> Portal["One engineering portal"]
  classDef service fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef reader fill:#194553,stroke:#5eead4,color:#ecfeff
  class A,B,C service
  class Portal reader
```

Each service bundles its docs into the release. It provides a common way to list documents and fetch a selected page. The portal uses the index to build navigation and then renders the article the engineer opens.

Right now the docs mostly record why a workflow works the way it does, what changed and why, and the design rules each service follows. I'd like the portal to help with incident investigation eventually, but it isn't used that way yet.

## Why not Confluence

We had used Confluence, and we still do for some kinds of documents. For workflow docs, the problem was upkeep. The code lived in one place and its explanation in another, so every change meant doing the work twice. Pages fell behind, and they were hard to find, even with AI search.

It's like keeping a machine's manual in a different building. Every time someone adjusts the machine, they have to walk over and update the manual, and after a while nobody bothers. Keeping docs in the repo is taping the manual to the machine.

```mermaid
flowchart TD
  accTitle: Docs on a separate platform compared with docs in the repository
  accDescr: With a separate wiki, updating docs is an extra step after the code change and is often skipped. With docs in the repository, the code and docs change in one pull request and the portal shows the released version.
  subgraph Before["Docs on a separate platform"]
    C1["Change the code"] --> P1["Pull request and release"]
    C1 -.->|Extra step, often skipped| W1["Update the wiki page"]
  end
  subgraph After["Docs in the repository"]
    C2["Change the code and its docs"] --> P2["One pull request and release"]
    P2 --> R2["Portal shows the new version"]
  end
  classDef risk fill:#4a2330,stroke:#fca5a5,color:#fff1f2
  classDef safe fill:#194553,stroke:#5eead4,color:#ecfeff
  class W1 risk
  class R2 safe
```

We work with AI agents a lot now, and that made docs in the repository even more useful. An agent working on a service reads the docs right next to the code, so it has the right context and less room to make things up. When it changes the code, it can update the docs in the same change. Confluence could have worked too, but Markdown in each repo is just simpler to keep up to date.

## What happens as more services join

A new service can publish its docs through the same interface. The portal fetches the index and page for the service the reader is looking at. Growing the collection does not require anyone to copy every team’s Markdown into a central repository or publish the docs again from the portal.

There is a trade-off. If the service that serves a document is unavailable, its page may be unavailable too. The portal keeps that failure local to the affected service.

## Who can read them

The portal retrieves internal docs through a gateway that checks access. Each service only serves pages from the index created from its bundled Markdown. That keeps the reading surface tied to the docs that were shipped with the release.

## What I took away

Docs stay current when updating them is part of the same change as the code. Choosing the simpler option, Markdown in the repo, mattered more than choosing the tool with the most features.
