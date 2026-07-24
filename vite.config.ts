import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT for GitHub Pages: if you deploy to
// https://<username>.github.io/<repo-name>/  set base to "/<repo-name>/".
// If you deploy to a user/organization root site (https://<username>.github.io/)
// or a custom domain, use "/" instead.
export default defineConfig({
  plugins: [react()],
  base: "/IPMA-WEATHER/",
});
