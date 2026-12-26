---
date: 2026-12-04
---

# Keeping live notifications fast as connections grow

When a report finishes, the notification should still be waiting for the user, even if they've already closed the tab. That was my starting point for designing the inbox and the live stream, while keeping the number of open connections under control.

## Why I split the flow

Several services send notifications, and a single browser stream can stay open for hours. I didn't want a business operation to get stuck just because notification delivery was slow. I also wanted the browser to catch up on anything it missed after a disconnect, without asking the sending service to send it again.

```mermaid
flowchart TD
  accTitle: Push and pull notification architecture
  accDescr: A business service writes to an outbox, a worker delivers to the notification service, and the gateway pushes live updates or pulls inbox state on demand.
  Product["Business services"] -->|Record notification| Outbox[("Transactional outbox")]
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

- **From the business service to the inbox.** The service writes the notification to a transactional outbox in the same transaction as the business change. A worker then picks up the queue and sends it to the notification service. If the same request arrives twice because of a retry, the receiver recognizes it, so nothing shows up twice in the inbox.
- **From the inbox to the browser.** Once the notification is saved, a publish–subscribe relay tells the instances holding the user's connection. The gateway passes it on to the browser over Server-Sent Events (SSE).
- **When the browser falls behind.** The app can fetch the inbox and the unread count at any time. After a disconnect, the browser asks for everything since the last notification it received. If it's too far behind, it just reloads the inbox.

The relay is what makes the bell update right away. The stored inbox is what lets users come back later and see everything that happened while they were gone.

## Why SSE

Notifications only go one way, from the server to the browser. Marking one as read is just a normal request, so the browser never needs to push messages back. SSE runs over plain HTTP, works through the gateway and authentication we already had, and was designed from the start to reconnect from the last event received. WebSocket would work, but it's overkill here: it's a two-way protocol with its own connection handling, and this feature never uses the way back.

The other option was polling, and that's the most wasteful one. Every open browser asks the server every few seconds whether anything changed. The more users there are and the more often they ask, the heavier the load, and almost every answer is "nothing yet." With SSE, the server only sends something when there's actually a notification.

Think of a long car ride. Polling is the kid in the back seat asking "are we there yet?" every five minutes. WebSocket is installing a walkie-talkie when only the driver ever has news. SSE is the driver simply saying "we're here" when you arrive.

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

## When users open several tabs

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

On browsers that support it, only one tab opens the stream and shares notifications with the others. If that tab closes, another one takes over. On the server, each instance keeps its own live connections, and a browser left open and idle doesn't hold a database connection for as long as the stream is alive.

If a client is slow, only its own buffer fills up, and then it reconnects. Other users aren't held back while it catches up. This also splits the load into two kinds: more business events need more delivery capacity, while more open browsers mostly add load to the streaming instances.

## Who can send and read

Only internal services can send notifications. The gateway only serves reads and streams for the signed-in user, within their organization. The same rule applies when the browser catches up on missed notifications or changes read status.

## What I took away

I chose the transport by looking at which way the data flows, and the simplest option that fit turned out to be enough. The guarantee that a notification won't get lost comes from the outbox and the stored inbox, not from the live connection. Once I saw that, I stopped expecting the live part to be perfect. It just had to be fast.
