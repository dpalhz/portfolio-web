# Keeping live notifications responsive as connections grow

When a report finishes, its notification should still be there if the user closed the tab. I designed the inbox and live stream around that expectation while keeping connection usage under control.

## Why I split the flow

Several services generate updates, and a browser stream can stay open for hours. I wanted a business operation to finish even when notification delivery was slow. I also wanted the browser to catch up after a disconnect without making the producer send the event again.

```mermaid
flowchart TD
  accTitle: Push and pull notification architecture
  accDescr: A business service writes to an outbox, a worker delivers to the notification service, and the gateway pushes live updates or pulls inbox state on demand.
  Product["Business services"] -->|Record delivery intent| Outbox[("Transactional outbox")]
  Outbox -->|Claim pending work| Worker["Delivery worker"]
  Worker -->|Push notification| Hub["Notification service"]
  Hub -->|Store before signaling| Inbox[("Durable inbox")]
  Hub -->|Live signal after commit| Relay["Publish–subscribe relay"]
  Relay --> Gateway["Application gateway"]
  Gateway -->|Live SSE updates| Browser["Browser"]
  Browser -. Pull inbox or recover .-> Gateway
  Gateway -. Scoped read .-> Hub
  classDef storage fill:#233f66,stroke:#93c5fd,color:#eff6ff
  classDef edge fill:#194553,stroke:#5eead4,color:#ecfeff
  class Outbox,Inbox storage
  class Gateway,Browser edge
```

- **From the business service to the inbox.** The service records the notification intent in a transactional outbox alongside the business change. A worker pulls pending entries and pushes them to the notification service. The receiver recognizes a retry of the same request and avoids creating a duplicate inbox entry.
- **From the inbox to the browser.** Once the inbox entry is saved, a publish–subscribe relay signals the instances handling live connections. The gateway sends the update to the browser using Server-Sent Events (SSE).
- **When the browser needs to catch up.** The app can pull the current inbox and unread count. After a disconnect, it can replay what changed since its last seen position. For a bigger gap, it refreshes the inbox.

The relay makes the bell update quickly. The stored inbox is what lets users come back and see what happened while they were away.

## Why SSE

Live updates only flow one way: from the server to the browser. Marking a notification as read is an ordinary request, so I didn't need a channel for the browser to send messages back. SSE runs over regular HTTP, works through the existing gateway and its authentication, and its format already accounts for reconnecting from the last event received. WebSocket would have added a two-way protocol and connection handling that this feature never uses.

Polling was the other option. Every open browser would ask the server on a timer, whether or not anything had changed. Load would grow with the number of users and how often they ask, and most of those requests would come back empty. With SSE, the server only sends something when there is an update.

Think of a long car ride. Polling is the kid in the back seat asking "are we there yet?" every few minutes. WebSocket is a two-way radio on a trip where only the driver ever has news. SSE is the driver just saying "we're here" when you arrive.

```mermaid
sequenceDiagram
  accTitle: Polling compared with SSE
  accDescr: With polling, the browser keeps asking and most answers are empty. With SSE, the browser opens one stream and the server sends a message only when something happens.
  participant B as Browser
  participant S as Server
  rect rgb(74, 35, 48)
  Note over B,S: Polling: ask again and again
  B->>S: Anything new?
  S-->>B: No
  B->>S: Anything new?
  S-->>B: No
  B->>S: Anything new?
  S-->>B: Yes, one update
  end
  rect rgb(25, 69, 83)
  Note over B,S: SSE: open once, wait for news
  B->>S: Open one stream
  S-->>B: Update, when it happens
  S-->>B: Next update, when it happens
  end
```

## What happens with several tabs open

```mermaid
sequenceDiagram
  accTitle: Shared stream and recovery
  accDescr: One tab owns a live stream and relays updates to the other tabs. A replacement tab can resume from the last seen event or refresh its inbox.
  participant Tabs as Other tabs
  participant Leader as Active tab
  participant Edge as Streaming gateway
  participant Inbox as Inbox service
  Leader->>Edge: Open shared stream
  Edge-->>Leader: Send live update
  Leader-->>Tabs: Share update
  Note over Tabs,Leader: Another tab can take over
  Leader->>Edge: Resume from last seen position
  Edge->>Inbox: Read missed updates
  Inbox-->>Edge: Return replay or refresh instruction
  Edge-->>Leader: Catch up
```

On supported browsers, one tab opens the stream and shares updates with the others. When that tab closes, another can take over. Server instances keep their live connections locally, and a browser sitting idle does not reserve a database connection for the life of that stream.

A slow client can fill its own buffer and reconnect. Other users keep receiving updates while it catches up. That also separates two kinds of scaling work: more business events call for more delivery capacity, while more open browsers mainly increase the load on streaming instances.

## Who can publish and read

Publishing is an internal service operation. The gateway serves reads and streams for the signed-in recipient and their organization. The same scope applies to replay and changes to read status.

## What I took away

I picked the transport based on which way the data flows, and the simplest option that fit was enough. The promise that a notification won't get lost comes from the outbox and the stored inbox, not from the live connection. Once I saw that, I stopped expecting the live part to be bulletproof. It only had to be fast.
