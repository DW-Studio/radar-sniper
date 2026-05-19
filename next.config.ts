import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* -----------------------------------------------
   * Turbopack 文件系统缓存（beta）
   * 将编译产物持久化到磁盘，避免异常退出后缓存损坏
   * 参考: https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopack
   * ----------------------------------------------- */
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },

  /* Turbopack 显式扩展名解析
   * 确保 JSON / CSS 等文件类型被正确识别 */
  turbopack: {
    resolveExtensions: [
      ".tsx",
      ".ts",
      ".jsx",
      ".js",
      ".mjs",
      ".json",
      ".css",
    ],
  },
};

export default nextConfig;
