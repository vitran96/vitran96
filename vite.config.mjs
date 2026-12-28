import { defineConfig } from "vite";
import a11y from "vite-plugin-a11y";

// Vite only reloads when the URL ends in the edited file name, so /design-system would miss
// edits to design-system.html. Reload every open page on any HTML change instead.
const reloadOnHtml = {
  name: "reload-on-html",
  // @ts-ignore
  handleHotUpdate({ file, server }) {
    if (!file.endsWith(".html")) return;
    server.ws.send({ type: "full-reload" });
    return [];
  },
};

// axe-core scan on every page in `vite dev`; violations go to the browser console. Off in builds.
export default defineConfig({
  plugins: [a11y(), reloadOnHtml],
});
