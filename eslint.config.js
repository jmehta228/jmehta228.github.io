import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";

export default [
    { ignores: ["dist/", ".ssr/", "node_modules/", ".github/", "public/", "playwright-report/", "test-results/", ".lighthouseci/"] },
    js.configs.recommended,
    {
        files: ["src/**/*.{js,jsx}"],
        plugins: { react, "react-hooks": reactHooks },
        languageOptions: {
            globals: globals.browser,
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
        settings: { react: { version: "detect" } },
        rules: {
            ...react.configs.recommended.rules,
            ...react.configs["jsx-runtime"].rules,
            ...reactHooks.configs.recommended.rules,
            "react/prop-types": "off",
            // Page copy contains apostrophes and quotes; entity-escaping them hurts readability.
            "react/no-unescaped-entities": "off",
        },
    },
    {
        files: ["scripts/**/*.mjs", "*.config.js"],
        languageOptions: { globals: globals.node },
    },
    {
        // page.evaluate() callbacks run in the browser, so tests see both sets of globals.
        files: ["tests/**/*.js"],
        languageOptions: { globals: { ...globals.node, ...globals.browser } },
    },
];
