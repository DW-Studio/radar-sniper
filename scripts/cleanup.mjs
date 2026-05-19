#!/usr/bin/env node

/**
 * 清理脚本 — 在 `next dev` 启动前自动执行
 *
 * 功能:
 *  1. 杀掉残留在 3000 端口的旧 node 进程（避免端口冲突）
 *  2. 删除损坏的 Turbopack SST 缓存（避免编译卡死）
 *  3. `--force` 模式删除整个 .next 目录（完整重建）
 *
 * 使用方式:
 *  每次 `npm run dev` 会自动触发（由 predev 脚本调用）
 *  手动执行: `node scripts/cleanup.mjs --force`
 */

import { execSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const isForce = process.argv.includes("--force");
const TURBOPACK_CACHE = join(root, ".next", "dev", "cache", "turbopack");

// ── 1. 杀掉占用 3000 端口的进程 ──────────────────────────────
try {
  const result = execSync(
    `netstat -ano | findstr ":3000 " | findstr LISTENING`,
    { encoding: "utf8", stdio: ["pipe", "pipe", "ignore"] }
  );

  const pids = new Set(
    result
      .split("\n")
      .map((line) => line.trim().split(/\s+/).pop())
      .filter(Boolean)
  );

  for (const pid of pids) {
    try {
      execSync(`taskkill /f /pid ${pid}`, { stdio: "ignore" });
      console.log(`  ✓ 已终止残留进程 PID ${pid}`);
    } catch {
      // 进程可能已经结束,忽略
    }
  }
} catch {
  // 没有进程占用 3000 端口,正常
}

// ── 2. 清理损坏的 Turbopack SST 缓存 ──────────────────────────
if (existsSync(TURBOPACK_CACHE)) {
  try {
    rmSync(TURBOPACK_CACHE, { recursive: true, force: true });
    console.log("  ✓ 已清理 Turbopack SST 缓存");
  } catch (err) {
    console.error(`  ✗ 清理缓存失败: ${err.message}`);
  }
}

// ── 3. --force 模式：完整重建 ────────────────────────────────
if (isForce) {
  const nextDir = join(root, ".next");
  if (existsSync(nextDir)) {
    try {
      rmSync(nextDir, { recursive: true, force: true });
      console.log("  ✓ 已完整删除 .next 目录（force 模式）");
    } catch (err) {
      console.error(`  ✗ 删除 .next 失败: ${err.message}`);
    }
  }
}

console.log("  ✓ 环境清理完成,启动 dev server...");
