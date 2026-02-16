import { defineConfig } from 'vite'
import { reactRouter } from "@react-router/dev/vite";
import babel from "vite-plugin-babel";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // --- ADD THIS MINI PLUGIN ---
    {
      name: "ignore-chrome-devtools-noise",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url?.includes(".well-known") || req.url?.includes("favicon.ico")) {
            res.statusCode = 404;
            return res.end();
          }
          next();
        });
      },
      // ADD THIS BLOCK:
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url?.includes(".well-known") || req.url?.includes("favicon.ico")) {
            res.statusCode = 404;
            return res.end();
          }
          next();
        });
      },
    },
    // ----------------------------
    reactRouter(),
    // We use a separate babel plugin to apply the compiler
    babel({
      filter: /\.[jt]sx?$/,
      babelConfig: {
        presets: ["@babel/preset-typescript"], 
        plugins: [
          ["babel-plugin-react-compiler", { target: "19" }],
        ],
      },
    }),
  ],
})
