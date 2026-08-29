import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "contract/**",
  ]),
]);

export default eslintConfig;
