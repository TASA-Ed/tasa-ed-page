import tailwindcss from "@tailwindcss/vite";
import { sveltekit } from "@sveltejs/kit/vite";
import adapter from "@sveltejs/adapter-static";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter({
        // default options are shown. On some platforms
        // these options are set automatically — see below
        pages: "build",
        assets: "build",
        fallback: undefined,
        precompress: false,
        strict: true
      }),
      paths: {
        relative: false
      },
      prerender: {
        handleHttpError: "warn",
        entries: ["*", "/[...404]"]
      }
    })
  ],
  server: {
    host: "0.0.0.0", // 监听所有地址
    port: 5173, // 指定启动端口
    open: true // 启动后自动打开浏览器
  },
  build: {
    rolldownOptions: {
      checks: {
        pluginTimings: false
      }
    }
  }
});
