import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import glob from "fast-glob";
// import browserslist from "browserslist";
// import { browserslistToTargets } from "lightningcss";
const __dirname = dirname(fileURLToPath(import.meta.url));
/* Dynamisch alle pages uit pages folder verzamelen */
const input = {
  main: resolve(__dirname, "index.html"),
};
const pages = glob.sync("pages/*.html");
pages.forEach((page) => {
  const name = page.split("/").pop().replace(".html", "");
  input[name] = resolve(__dirname, page);
});
export default defineConfig({
  build: {
    rollupOptions: {
      input,
    },
  },
  // css: {
  //   transformer: "lightningcss",
  //   lightningcss: {
  //     targets: browserslistToTargets(browserslist(">= 0.25%")),
  //   },
  // },
});
