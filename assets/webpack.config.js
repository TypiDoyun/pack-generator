import path from "path";
import { fileURLToPath } from "url";

const scriptEntry = "src/main.js"; // Entry point of your script

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * @type {import("webpack").Configuration}
 */
export default {
    entry: path.resolve(__dirname, scriptEntry),
    mode: "production",
    target: ["es2020"],
    optimization: {
        minimize: true,
    },
    output: {
        filename: "main.js", // Output filename for the bundled code
        path: path.resolve(__dirname, "scripts"),
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "src/"),
        }
    },
    experiments: {
        outputModule: true,
    },
    externalsType: "module",
    externals: {
        "@minecraft/server": "@minecraft/server",
        "@minecraft/server-ui": "@minecraft/server-ui",
        "@minecraft/server-admin": "@minecraft/server-admin",
        "@minecraft/server-gametest": "@minecraft/server-gametest",
        "@minecraft/server-net": "@minecraft/server-net",
        "@minecraft/server-common": "@minecraft/server-common",
        "@minecraft/debug-utilities": "@minecraft/debug-utilities",
    },
};