import stylistic from "@stylistic/eslint-plugin";
import { Linter } from "eslint";

export default {
    name: "suil-lints/eslint/typescript",
    plugins: {
        "@stylistic": stylistic
    },
    rules: {
        "no-unused-vars": "off",
        "@stylistic/type-annotation-spacing": [
            "error",
            {
                before: false,
                after: false
            }
        ],
        "@stylistic/arrow-spacing": [
            "error",
            {
                before: true,
                after: true
            }
        ],
        "@typescript-eslint/no-inferrable-types": "error",
        "@typescript-eslint/no-unused-vars": [
            "error",
            {
                args: "all",
                argsIgnorePattern: "^_"
            }
        ],
        "@typescript-eslint/no-explicit-any": [
            "error",
            {
                ignoreRestArgs: true
            }
        ],
        "@typescript-eslint/naming-convention": [
            "warn",
            {
                selector: "typeLike",
                format: ["PascalCase"]
            },
            {
                selector: "function",
                format: [
                    "camelCase",
                    "PascalCase"
                ],
                leadingUnderscore: "allow"
            },
            {
                selector: "variable",
                modifiers: ["const"],
                format: [
                    "UPPER_CASE",
                    "camelCase",
                    "PascalCase"
                ],
                leadingUnderscore: "allow"
            },
            {
                selector: "variable",
                modifiers: ["const", "global"],
                types: ["function"],
                format: [
                    "camelCase",
                    "PascalCase"
                ],
                leadingUnderscore: "allow"
            },
            {
                selector: "variable",
                types: ["function"],
                format: [
                    "camelCase"
                ],
                leadingUnderscore: "allow"
            },
            {
                // Protected members use a single `_` prefix.
                selector: "memberLike",
                modifiers: ["protected"],
                format: ["camelCase"],
                leadingUnderscore: "require"
            },
            {
                // Private members use a double `__` prefix.
                selector: "memberLike",
                modifiers: ["private"],
                format: ["camelCase"],
                leadingUnderscore: "requireDouble"
            },
            {
                // Allow quoted kebab-case object/type properties
                selector: [
                    "objectLiteralProperty",
                    "typeProperty",
                    "property"
                ],
                modifiers: ["requiresQuotes"],
                filter: {
                    regex: "^@",
                    match: false
                },
                format: null,
                custom: {
                    regex: "^(?:[a-z][a-zA-Z0-9]*|[a-z][a-z0-9]*(?:-[a-z0-9]+)*)$",
                    match: true
                },
                leadingUnderscore: "allow"
            },
            {
                selector: "variableLike",
                format: ["camelCase"],
                leadingUnderscore: "allow"
            },
            {
                selector: "default",
                format: null,
                leadingUnderscore: "allow",
                trailingUnderscore: "allow"
            }
        ]
    }
} satisfies Linter.Config;
