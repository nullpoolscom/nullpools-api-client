# Nullpools API Client Contracts

Typed interfaces for the parts of the Nullpools API that are described by an OpenAPI specification: health, the read-only RPC proxies (Robinhood Chain and Starknet) and swap quotes (KyberSwap and 0x). The specification is the source for the generated React Query client and runtime validation schemas.

The signed-order feed, market index, relayer list and private-route proxy are served by the API but are not in this contract yet.

The web app publishes a copy of this specification at `https://nullpools.com/openapi.yaml`. When `openapi/openapi.yaml` changes, copy it to `apps/web/public/openapi.yaml` in `nullpools-web`.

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

Generated methods describe the service interface; availability of a chain or asset depends on the deployed integration.
