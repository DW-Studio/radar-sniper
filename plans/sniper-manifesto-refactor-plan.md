# Sniper Manifesto 重构计划

## 概述

将右上角的动态 [`TodayCapture`](../src/components/TodayCapture.tsx)（今日猎物点位）卡片重构为静态 [`SniperManifesto`]（狙击手宣言）引言卡片，移除所有动画效果，使用强排版美感的引言样式，并确保高度与下方九宫格矩阵视觉对齐。

---

## 当前架构

```
page.tsx
├── HeroSection                     <header> grid-cols-1 lg:grid-cols-3
│   ├── System Name                 lg:col-span-2
│   └── TodayCapture                lg:col-span-1 (右上角)
│       ├── Radar icon (animate-pulse)
│       ├── Label: "今日猎物点位"
│       ├── Breathing light dot (animate-pulse)
│       ├── Content text (动态)
│       └── Status dot (animate-ping)
├── Divider
└── main grid                        grid-cols-1 md:grid-cols-2 lg:grid-cols-3
    ├── CardGroup (找痛点)            3 cards
    ├── CardGroup (抄作业)            3 cards
    └── CardGroup (试金石)            3 cards   ← 九宫格
```

---

## 需要修改的文件

### 1. 创建 [`src/components/SniperManifesto.tsx`](../src/components/SniperManifesto.tsx) — 新组件

**功能**: 纯静态展示卡片，不依赖任何 props 或动态数据。

**核心要求**:
- 标题：`The Logic（底层逻辑）`
- 引言：`Learn to sell. Learn to build. If you can do both, you will be unstoppable.`
- **无任何动画**：移除 `animate-pulse`、`animate-ping`、呼吸灯
- 排版美感：使用大号装饰性引号、合适的字重/字距/行高，营造引言/格言质感
- 高度对齐：通过适当的 padding 和 min-height 确保卡片视觉重量与下方 CardGroup 列平衡

**设计方向**:
```
┌──────────────────────────────────┐
│  The Logic（底层逻辑）              │  ← 小号标签式标题，符合同类风格
│                                    │
│  "Learn to sell. Learn to build.  │  ← 大号引言字体，带装饰引号
│   If you can do both, you will    │
│   be unstoppable."                │
│                                    │
│  — Naval Ravikant                 │  ← 可选的来源署名（小号，弱化）
└──────────────────────────────────┘
```

**Tailwind 样式要点**:
- 与现有卡片保持视觉一致：`rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl`
- 内边距加大（如 `px-6 py-6` 或更大）以增加高度
- 引言文字：较大字重、优雅字体（可用 italic 或 tracking-wide）
- 装饰引号：用伪元素或独立 span 实现大号引号

### 2. 更新 [`src/components/HeroSection.tsx`](../src/components/HeroSection.tsx)

**变更**:
- 移除 `import { TodayCapture } from "./TodayCapture"`
- 添加 `import { SniperManifesto } from "./SniperManifesto"`
- 移除 `todayCapture` prop（接口和参数）
- 将 `<TodayCapture ...>` 替换为 `<SniperManifesto />`

### 3. 更新 [`src/app/page.tsx`](../src/app/page.tsx)

**变更**:
- 移除 `todayCapture` 从 config 的解构
- 移除 `<HeroSection>` 的 `todayCapture={todayCapture}` prop
- 保持 `<HeroSection systemName={systemName} />` 干净

### 4. 更新 [`src/data/config.json`](../src/data/config.json)

**变更**:
- 移除 `todayCapture` 字段（不再被任何组件引用）
- 或保留（不影响功能，但清理更佳）

### 5. 可选：删除 [`src/components/TodayCapture.tsx`](../src/components/TodayCapture.tsx)

- 如果该组件不再被任何地方引用，可安全删除
- 建议先确认没有其他 import

---

## 高度对齐策略

当前布局中 Header 和 Main 是两个独立的 grid 容器：

```
<header>  grid-cols-1 lg:grid-cols-3     ← HeroSection
<main>    grid-cols-1 md:grid-cols-2 lg:grid-cols-3  ← CardGroup 九宫格
```

由于它们在不同的 grid 容器中，无法让 Header 中的卡片高度精确等于 Main 中的列高。

**解决方案**: 通过 `min-h` + 充足的 `py` padding 让卡片视觉上"足够稳重"，与下方的网格形成视觉节奏感。

具体做法：
- `min-h-[140px]` 或类似值保证最小高度
- 引言文字居中或偏上布局，周围有留白呼吸空间
- 底部通过 flex-grow 或 padding 平衡视觉重量

---

## 执行顺序

1. 创建 `SniperManifesto.tsx` → 新组件
2. 更新 `HeroSection.tsx` → 替换导入和渲染
3. 更新 `page.tsx` → 清理 prop
4. 更新 `config.json` → 清理数据
5. 删除 `TodayCapture.tsx` → 清理旧文件

---

## Mermaid: 组件依赖关系

```mermaid
flowchart TD
    page[page.tsx] --> hero[HeroSection]
    page --> config[config.json]
    hero --> manifesto[SniperManifesto]
    hero --> TodayCapture
    
    style manifesto fill:#10b98120,stroke:#10b981,stroke-width:2
    style TodayCapture fill:#ef444420,stroke:#ef4444,stroke-dasharray:5
```

---
