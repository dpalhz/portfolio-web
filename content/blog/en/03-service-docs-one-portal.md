# Scaling service documentation with one engineering portal

I built a documentation portal that lets engineers learn how systems fit together while keeping each service team responsible for its own workflow documentation.

## The problem

An engineer picking up an unfamiliar workflow needs more than an API reference. They need to understand why the feature exists, which service owns each step, and what happens in normal and failure scenarios. That context lived across service repositories. A central copy would have been easy to browse but difficult to keep aligned with independently deployed services.

I centralized discovery and reading while keeping authoring and publishing with the service that owns the behavior.

## The design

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

- **Document the workflow next to the implementation.** Each service stores Markdown that explains purpose, flow, rules, and scenarios. An engineer can update behavior and its documentation in the same review.
- **Publish with the service release.** A service bundles its documents and builds an index from them. The common interface can list a service’s documents and retrieve the selected page.
- **Discover and read in one place.** The portal builds navigation from the index and fetches the selected document. A reader can follow references from one service to another without changing how they browse.

For example, someone tracing a delayed update can start with the producer’s workflow, then open the delivery service’s documentation to understand the responsibilities on either side of the handoff.

## Scaling across teams

The portal does not have to copy or re-release every team’s Markdown. As the number of services grows, each service publishes through the same document contract and remains free to release independently. The portal loads the selected service’s index and page rather than loading every service’s documentation at once.

## Security and operational boundaries

The portal retrieves internal documents through an authorized gateway. Each service serves only pages included in the index built from its bundled Markdown. Because documents are served with the running service, a service outage can make its documentation temporarily unavailable. The portal keeps that failure local to the affected service.

The result is one place to learn the system, with ownership and versioning still tied to the code that defines each workflow.
