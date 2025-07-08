import {
  defineConfig
} from "vite";
import uni from "@dcloudio/vite-plugin-uni";

export default defineConfig({
  plugins: [uni()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@/styles/variables.scss";`
      }
    }
  },
  server: {
    host: "0.0.0.0", // 指定服务器应该监听哪个IP地址,默认：localhost
    port: 5173, // 指定开发服务器端口,默认：5173
    proxy: {
      // 为开发服务器配置自定义代理规则
      "/frontend": {
        target: "https://gzzc.secxun.com/backend-manager-service/v1/client/", // 目标服务
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/frontend/, ""),
      },
    },
  },
});
