import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" makes the build work on any host / sub-folder
export default defineConfig({ plugins: [react()], base: "./" });
