import { defineConfig } from "vite";
import a11y from "vite-plugin-a11y";

// axe-core scan on every page in `vite dev`; violations go to the browser console. Off in builds.
export default defineConfig({
  plugins: [a11y()],
});
