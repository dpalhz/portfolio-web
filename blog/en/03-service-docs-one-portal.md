---
date: 2026-12-18
---

# Putting service documentation in one place

Whenever I open a workflow I haven't seen before, I want to know three things: what it's for, why it was built this way, and which design rules the code follows. I built a documentation portal so those answers live in one place.

## Where the docs live

The people who understand a service best are the team that works on it. So I kept the Markdown in each service's repo, where an engineer changing a workflow can review the code and its docs at the same time.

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

Every service ships its docs with its release, and they all expose the same way to list documents and fetch a page. The portal uses that list to build navigation and then shows the article you open.

Right now the docs are mostly notes on why a workflow works the way it does, what changed and why, and the design rules each service follows. Eventually I'd like the portal to help with incident investigation too, but it isn't there yet.

## Why not Confluence

We used Confluence before, and we still use it for some kinds of documents. But for workflow docs, the problem was upkeep. The code lived in one place and its explanation in another, so every change meant doing the work twice. Over time the pages fell behind and got hard to find, even with AI search.

It's like keeping a machine's manual in the building next door. Every time someone adjusts the machine, they have to walk over and update the manual. After a while, nobody bothers. Keeping docs in the repo is like taping the manual right onto the machine.

```mermaid
flowchart TD
  accTitle: Docs on a separate platform compared with docs in the repository
  accDescr: With a separate wiki, updating docs is an extra step after the code change and is often skipped. With docs in the repository, the code and docs change in one pull request and the portal shows the released version.
  subgraph Before["Docs on a separate platform"]
    C1["Change the code"] --> P1["Pull request and release"]
    C1 -.->|Extra step, often forgotten| W1["Update the wiki page"]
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

These days we work with AI agents a lot, and that makes docs in the repo even more useful. An agent working on a service can read the docs sitting right next to the code, so it has the right context and is less likely to hallucinate. When it changes the code, it can update the docs in the same change. Confluence could have worked, but Markdown in each repo is much easier to keep up to date.

## As more services join

A new service just publishes its docs through the same interface. The portal only fetches the list and pages for the service you're looking at. So adding a service doesn't mean someone has to copy every team's Markdown into one repo or republish everything from the portal.

The trade-off is that if the service serving a document is down, its pages can't be opened either. But the problem stays with that service. Docs for every other service are still readable.

## Who can read them

The portal fetches docs through a gateway that checks access. Each service only serves pages listed from the Markdown it shipped with. So what you can read always matches the version that's actually running.

## What I took away

Docs stay up to date when updating them is part of the same change as the code. Picking the simpler option, Markdown in the repo, mattered more than picking the tool with the most features.
