// react-router.config.ts
import type { Config } from "@react-router/dev/config";

export default {
  // Tell React Router where your app files are located
  appDirectory: "src",
  // 1. We enable SSR so the build process can "render" the HTML
  ssr: true,
  
  // 2. Define which specific paths to pre-render (SSG)
  async prerender() {
    return ["/", "/test"];
  },
} satisfies Config;