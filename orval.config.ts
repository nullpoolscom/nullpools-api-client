import { defineConfig, type InputTransformerFn } from "orval";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const clientSource = path.resolve(root, "packages/api-client-react/src");
const zodSource = path.resolve(root, "packages/api-zod/src");

const titleTransformer: InputTransformerFn = (config) => {
  config.info ??= {};
  config.info.title = "Api";
  return config;
};

export default defineConfig({
  client: {
    input: {
      target: path.resolve(root, "openapi/openapi.yaml"),
      override: { transformer: titleTransformer },
    },
    output: {
      workspace: clientSource,
      target: "generated",
      client: "react-query",
      mode: "split",
      baseUrl: "/api",
      clean: true,
      prettier: true,
      override: {
        query: { version: 5 },
        fetch: { includeHttpResponseReturnType: false },
        mutator: { path: path.resolve(clientSource, "custom-fetch.ts"), name: "customFetch" },
      },
    },
  },
  zod: {
    input: {
      target: path.resolve(root, "openapi/openapi.yaml"),
      override: { transformer: titleTransformer },
    },
    output: {
      workspace: zodSource,
      client: "zod",
      target: "generated",
      schemas: { path: "generated/types", type: "typescript" },
      mode: "split",
      clean: true,
      prettier: true,
      override: {
        zod: { version: 3, coerce: { query: ["boolean", "number", "string"], param: ["boolean", "number", "string"], body: ["bigint", "date"], response: ["bigint", "date"] } },
        useDates: true,
        useBigInt: true,
      },
    },
  },
});
