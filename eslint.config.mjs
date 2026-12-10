import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      // Data-fetching + auth hydration patterns; core-web-vitals sets this to error in React 19.
      "react-hooks/set-state-in-effect": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
