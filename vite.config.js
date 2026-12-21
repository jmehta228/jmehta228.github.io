import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    // public/assets/ is copied to dist/assets/ as-is (CSS, fonts, images, PDFs),
    // so keep Vite's own hashed bundles out of that folder.
    build: { assetsDir: "static" },
    server: { port: 5501 },
});
