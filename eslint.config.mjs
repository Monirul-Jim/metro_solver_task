import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
   rules: {
      // Allow using 'any' type in TypeScript
      "@typescript-eslint/no-explicit-any": "off",

      // Allow unused variables
      "@typescript-eslint/no-unused-vars": "off",

      // Allow variables before definition
      "@typescript-eslint/no-use-before-define": "off",

      // Allow non-null assertions
      "@typescript-eslint/no-non-null-assertion": "off",

      // Allow unescaped characters in JSX
      "react/no-unescaped-entities": "off",
    },
  },
];

export default eslintConfig;
