import { defineConfig } from "bunup";

export default defineConfig({
    clean: true,
    minify: true,
    unused: {
        level: "error",
    },
});
