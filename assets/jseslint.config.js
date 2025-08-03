import js from "@eslint/js";
import globals from "globals";
import eslintConfigPrettier from "eslint-config-prettier";

const eslintConfig = [
    js.configs.recommended,

    {
    languageOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
    },

    eslintConfigPrettier,
];

export default eslintConfig;