# Inkmesh: Shared Contracts

**A shared TypeScript package of DTOs, WebSocket event names and microservice message patterns, used by every part of Inkmesh, a real-time collaborative fiction-writing platform. It gives the front end, the API gateway and the microservices one source of truth for their types.**

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm_workspaces-F69220?logo=pnpm&logoColor=white)

> **Inkmesh is a full-stack project split across four repositories:**
> [client](https://github.com/FenrisuIven/client_inkmesh) · [api](https://github.com/FenrisuIven/api_inkmesh) · [services](https://github.com/FenrisuIven/services_inkmesh) · **contracts** (this repo)

---

## Why it exists

In a distributed system, front end and back end can easily drift apart. If the gateway sends `create-project` and the service listens for `createProject`, nothing fails until runtime. This package defines every name and payload once, so **a mismatch becomes a compile error.**

## What's inside

| Export | Used for |
|---|---|
| `PROJECT_MESSAGES`, `DOCUMENT_MESSAGES`, `DRAFT_MESSAGES`, `CHAT_MESSAGES` | Message patterns for NestJS TCP microservices (gateway to services) |
| `DRAFT_EVENTS`, `CHAT_EVENTS` | Socket.IO event names (client to gateway) |
| `SyncPayload`, `SyncResponse`, `SessionInitResponse` | Diff-based document sync protocol |
| `DraftUpdatePayload` | Quill Delta updates for the shared real-time draft |
| `ProjectDto`, `MessageDto`, `ChatRoomDto`, user and character DTOs | Data passed between all layers |

## Usage

The other Inkmesh packages use it through pnpm workspaces:

```jsonc
// package.json
"dependencies": {
  "@inkmesh/contracts": "workspace:*"
}
```

```ts
import { DRAFT_EVENTS, type DraftUpdatePayload } from '@inkmesh/contracts';

socket.emit(DRAFT_EVENTS.UPDATE, payload satisfies DraftUpdatePayload);
```

## Build

```bash
pnpm install
pnpm build    # tsc -> dist/ (type declarations and source maps)
```

## Author

**[Alona Mostova](https://github.com/FenrisuIven)**, Full-Stack Web Developer <!-- TODO: add your name and LinkedIn / portfolio link -->
