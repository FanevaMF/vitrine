import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Anciennes démos autonomes (références de parité, chacune avec sa propre config) et documents.
    "demo1/**",
    "demo2/**",
    "demo3/**",
    "demo4/**",
    "docs/**",
  ]),
]);

export default eslintConfig;
