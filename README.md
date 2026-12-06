# Nullpools API Client Contracts

Typed interfaces for applications integrating with Nullpools services. The OpenAPI specification is the source for the generated React Query client and runtime validation schemas.

## Packages

- `@nullpools/api-client-react` — generated React Query hooks and configurable fetch helper.
- `@nullpools/api-zod` — generated Zod schemas for API requests and responses.

This repository publishes client contracts only. It does not contain the service implementation or operational credentials.

## Generate and verify

Requirements: Node.js 20 or newer and pnpm 10.

```sh
pnpm install
pnpm generate
pnpm typecheck
```

Generated methods describe the service interface; endpoint, network, and asset availability remains dependent on the corresponding deployed integration.
