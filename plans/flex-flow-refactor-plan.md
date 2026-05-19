# Flex Flow 重构计划 - 告别死板对称

## 目标概述

将当前 3×3 九宫格对称布局重构为垂直非对称流布局，每板块仅保留 2 张最核心的工具卡片，视觉风格更加克制内敛。

## 涉及文件与修改清单

### 1. `src/data/config.json` — 数据替换

将 9 个工具缩减为 6 个（每板块 2 个），更新描述文案：

**找痛点**（原 3 个 → 2 个）
| name | url | icon | action |
|------|-----|------|--------|
| Reddit | https://reddit.com/r/SaaS | message-circle | 全球需求金矿 |
| V2EX | https://www.v2ex.com | hash | 本土极客脑洞 |

**抄作业**（原 3 个 → 2 个）
| name | url | icon | action |
|------|-----|------|--------|
| GitHub Trending | https://github.com/trending | github | 白嫖开源逻辑 |
| Wappalyzer | https://www.wappalyzer.com | search | 一键拆解技术栈 |

**试金石**（原 3 个 → 2 个）
| name | url | icon | action |
|------|-----|------|--------|
| Product Hunt | https://www.producthunt.com | rocket | 全球产品审判席 |
| 创造者日报 | https://creatorsdaily.com | eye | 国内新品首发站 |

所有 `icon` 值均已在 `iconMap` 中存在，无需新增 Lucide 图标导入。

### 2. `src/app/page.tsx` — 布局调整

- `max-w-xl` → `max-w-2xl`
- 外层容器改为 `mx-auto px-4` 窄屏居中模式
- 移除 `overflow-x-hidden`（不再需要，因无对称网格）
- `gap-10` → `gap-8`（减少板块间距，配合非对称流更紧密）

预期效果：
```diff
- <div className="mx-auto flex min-h-dvh max-w-xl flex-col gap-10 overflow-x-hidden bg-[#0a0a0a] px-4 py-4 md:px-6 md:py-6">
+ <div className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-8 bg-[#0a0a0a] px-4 py-4 md:px-6 md:py-6">
```

### 3. `src/components/DashboardCard.tsx` — 视觉降噪

核心修改点：

**a) 缩小背景色差**
- 当前：`bg-zinc-900/30` → 改为 `bg-zinc-900/10`（更接近主背景 `#0a0a0a`）

**b) 默认无边框，Hover 才显示翡翠绿边框**
- 当前：`border-zinc-800/15` → 改为 `border-transparent`
- Hover：`hover:border-emerald-500/40`（保留）
- 减弱 Hover 发光强度：`hover:shadow-[0_0_16px_rgba(16,185,129,0.10)]` → `hover:shadow-[0_0_12px_rgba(16,185,129,0.06)]`

**c) 简化描述文本**
- 当前：`name` 含英文括号（如 `Reddit (r/SaaS)`）
- 改为：`name` 只保留纯中文/英文名，`action` 作为"一句大白话描述"

### 4. `src/components/CardGroup.tsx` — 无需修改

当前组件已使用 `flex flex-col gap-2` 垂直堆叠，自动适配不同卡片数量，天然满足"非对称流"需求。只需确认 section 级别的 `gap-4` 保留即可。

### 5. `src/components/HeroSection.tsx` — 可选精简

当前 HeroSection 已比较干净。如果需要进一步降噪，可将 subtitle 从 `text-zinc-600` 改为更淡的 `text-zinc-700`。

## 图标映射确认

| 配置中的 icon | iconMap 中的 Lucide 组件 | 状态 |
|:---:|:---:|:---:|
| message-circle | MessageCircle | ✅ 已存在 |
| hash | Hash | ✅ 已存在 |
| github | GitFork | ✅ 已存在 |
| search | Search | ✅ 已存在 |
| rocket | Rocket | ✅ 已存在 |
| eye | Eye | ✅ 已存在 |

所有图标均无需额外导入，零依赖变动。

## 执行顺序

```
1. config.json  ← 先改数据（独立，不影响编译）
2. DashboardCard.tsx  ← 改视觉样式
3. page.tsx  ← 最后改布局
4. 启动 dev server 验证
```

## 预期视觉对比

| 项目 | 当前（修改前） | 修改后 |
|:---|:---|:---|
| 布局 | 3×3 九宫格对称 | 垂直非对称流，每板块 2 卡 |
| 宽度 | max-w-xl | max-w-2xl |
| 卡片背景 | bg-zinc-900/30（较明显） | bg-zinc-900/10（极弱，几乎融入背景） |
| 卡片边框 | 默认可见边框（zinc-800/15） | 默认无边框（border-transparent） |
| 卡片 Hover | 翠绿边框 + 发光 | 翠绿边框 + 微弱发光 |
| 工具总数 | 9 个 | 6 个 |
| 描述文案 | 工程化/功能式描述 | 大白话标签式描述 |
