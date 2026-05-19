# 禅意极简重构计划 (Zen Minimalist Refactor)

## 目标

将导航页彻底重构为"禅意极简"风格，全中文界面，居中对齐，减弱视觉干扰。

---

## 变更文件一览

| # | 文件 | 操作 | 说明 |
|---|------|------|------|
| 1 | `src/data/config.json` | **修改** | 全中文化数据替换 |
| 2 | `src/components/HeroSection.tsx` | **重写** | 删除 SniperManifesto，精简为纯标题 |
| 3 | `src/components/CardGroup.tsx` | **修改** | 移除英文 subtitle 渲染 |
| 4 | `src/components/DashboardCard.tsx` | **微调** | 减弱默认边框，强化悬停翡翠绿效果 |
| 5 | `src/app/page.tsx` | **重构** | 居中容器、简化结构、去掉分割线 |
| 6 | `src/app/layout.tsx` | **微调** | 更新 title/description 元数据 |
| 7 | `src/components/SniperManifesto.tsx` | **删除** | 不再使用，清理无用文件 |

---

## 详细改动说明

### 1. [`src/data/config.json`](src/data/config.json) — 全中文配置

```
systemName: "Radar Sniper v1.0" → "独立开发雷达 v1.0"

categories[0]: 找痛点
  - subtitle: "Pain Points" → 删除该字段
  - description: "挖掘真实需求与用户槽点" → "挖掘真实求助与产品槽点"
  - sites[0].action: "挖掘真实求助与槽点" → "挖掘真实求助与产品槽点"
  - sites[1].action: "拆解大厂软件的负评" → "拆解大厂昂贵软件的 1 星差评"
  - sites[2].action: "监控 X 上的 AI 趋势爆帖" → "监控 X 推特上的 AI 趋势爆帖"

categories[1]: 抄作业
  - subtitle: "Reverse Engineering" → 删除该字段
  - description: "穿透分析与技术拆解" → "拆解真实盈利与变现复盘" (更新)
  - sites[0].action: "穿透分析真实盈利复盘" → "穿透分析真实盈利与变现复盘"
  - sites[1].action: "拆解竞品流量来源与策略" → "拆解竞品真实流量来源与营销策略"
  - sites[2].action: "快速获取技术实现逻辑" → "快速获取底层技术与开源逻辑"

categories[2]: 试金石
  - subtitle: "Launchpad" → 删除该字段
  - description: "像素级学习 Landing Page 转化" → "像素级学习落地页转化与文案"
  - sites[0].action: "像素级学习 Landing Page 转化" → "像素级学习落地页转化与文案"
  - sites[1]: "Hacker News (Show HN)" → "Hacker News"; action → "硅谷极客对硬核技术的无情审判"
  - sites[2]: "Indie Hackers (Milestones)" → "Indie Hackers 里程碑"; action → "拆解别人拿到的第一个 100 美金"
```

### 2. [`src/components/HeroSection.tsx`](src/components/HeroSection.tsx) — 纯标题组件

**现状：** 使用 lg:grid-cols-3 布局，左侧 2 列放标题，右侧 1 列放 SniperManifesto

**改为：** 纯左对齐标题 + 副标题

```tsx
// 新结构
<header className="mb-12">  {/* 下方留出充足呼吸空间 */}
  <div className="flex items-center gap-3">
    <div className="...">图标</div>
    <div>
      <h1>独立开发雷达 v1.0</h1>
      <p>数据驱动 · 极简狙击</p>
    </div>
  </div>
</header>
```

### 3. [`src/components/CardGroup.tsx`](src/components/CardGroup.tsx) — 移除英文 subtitle

**现状：** `<h2>` 内同时显示 `{title}` 和 `{subtitle}`（中文 + 英文）

**改为：** 只显示 `{title}`，删除 `<span className="text-xs font-normal text-zinc-600">{subtitle}</span>` 行

同时由于 config 中已删除 subtitle 字段，接口中 subtitle 可设为可选或移除。

### 4. [`src/components/DashboardCard.tsx`](src/components/DashboardCard.tsx) — 边框视觉微调

**现状：**
- 默认边框：`border-zinc-800`（亮灰色，对比度较高）
- 悬停边框：`hover:border-emerald-500/50`
- 悬停发光：`hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]`

**改为：**
- 默认边框：`border-zinc-800/40`（降低对比度，更柔和隐蔽）
- 悬停边框：`hover:border-emerald-500/50`（保持不变）
- 悬停发光：保持 `hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]`

### 5. [`src/app/page.tsx`](src/app/page.tsx) — 布局大改

**现状：**
```
max-w-7xl (接近全宽)
├─ HeroSection (含 SniperManifesto)
├─ Divider (分割线)
├─ Main (3 列网格)
└─ Footer
```

**改为：**
```
max-w-5xl mx-auto (居中，非满屏)
├─ HeroSection (纯标题，无 Manifesto) ← mb-12 大间距
├─ Main (3 列网格)
└─ Footer (更新文字)
```

### 6. [`src/app/layout.tsx`](src/app/layout.tsx) — 元数据更新

```ts
title: "Radar Sniper System — 极简导航站" → "独立开发雷达 v1.0 — 禅意极简导航"
description: "3+3+1 极简狙击流导航站 — 找痛点 / 抄作业 / 试金石" → "数据驱动 · 极简狙击 — 找痛点 / 抄作业 / 试金石"
```

### 7. [`src/components/SniperManifesto.tsx`](src/components/SniperManifesto.tsx) — 删除

删除整个文件。这个组件不再被任何文件引用。

---

## 架构变化图

```mermaid
flowchart LR
    subgraph 改前
        A1[page.tsx] --> B1[HeroSection]
        B1 --> C1[SniperManifesto]
        A1 --> D1[Divider]
        A1 --> E1[CardGroup x3]
        E1 --> F1[DashboardCard x3]
        E1 --> F1
    end

    subgraph 改后
        A2[page.tsx] --> B2[HeroSection 精简]
        A2 --> E2[CardGroup x3]
        E2 --> F2[DashboardCard x3 边框微调]
        E2 --> F2
    end

    改前 -->|重构| 改后
```

## 执行顺序

1. **config.json** — 先改数据，所有组件依赖的数据源
2. **CardGroup.tsx** — 移除 subtitle 渲染
3. **DashboardCard.tsx** — 微调边框
4. **HeroSection.tsx** — 重写为纯标题
5. **page.tsx** — 重构布局（居中、去分割线）
6. **layout.tsx** — 更新元数据
7. **SniperManifesto.tsx** — 最后删除（确认无引用后）
