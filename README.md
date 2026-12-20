# Nullpools API Client Contracts

Typed interfaces for the parts of the Nullpools API that are described by an OpenAPI specification: health, the read-only RPC proxies (Robinhood Chain and Starknet), swap quotes (KyberSwap and 0x), the signed-order feed, the market index, the relayer list and the private-route proxy. The specification is the source for the generated React Query client and runtime validation schemas.

The order schemas describe each order as the common fields plus a free-form `order` object, because the fields depend on the order kind. The API validates the exact fields of each kind. The private-route responses are normalised by the API, so the contract describes the normalised shape.

The web app publishes a copy of this specification at `https://nullpools.com/openapi.yaml`. When `openapi/openapi.yaml` changes, copy it to `apps/web/public/openapi.yaml` in `nullpools-web`. The site links the published file from its page head (`rel="service-desc"`), its footer and the docs introduction.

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

## Packages

| Package | Contents |
| --- | --- |
| [`@nullpools/api-zod`](packages/api-zod) | Zod schemas generated from the OpenAPI description |
| [`@nullpools/api-client-react`](packages/api-client-react) | React Query client generated from the OpenAPI description |

Both packages ship TypeScript source, so consume them with a bundler such as Vite. Their `package.json` files name this repository, and the `publishConfig` is set for public npm releases.
