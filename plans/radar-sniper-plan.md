# Radar Sniper System — 视觉与内容平衡微调方案

## 概述

基于现有 Dashboard 架构进行三项微调：补全试金石模块工具、激活今日猎物点位卡片、优化视觉布局一致性。

---

## 一、任务 1: 补全试金石 (Launchpad) 模块

### 变更文件
- [`src/data/config.json`](src/data/config.json)

### 具体操作
在 `launchpad` 分类的 `sites` 数组中增加两个新站点：

```json
{
  "name": "Hacker News (Show HN)",
  "url": "https://news.ycombinator.com/show",
  "icon": "hash",
  "action": "验证硬核技术的审判场"
},
{
  "name": "Indie Hackers (Milestones)",
  "url": "https://www.indiehackers.com/milestones",
  "icon": "flag",
  "action": "拆解产品的冷启动首胜"
}
```

> **注意**: 抄作业模块已有 `Indie Hackers`（通用），试金石新增 `Indie Hackers (Milestones)`（专攻里程碑），两者定位互补不冲突。

---

## 二、任务 2: 激活今日猎物点位卡片

### 2.1 数据层 — config.json

在 `todayCapture` 中新增 `content` 字段，支持手动在 JSON 中快速更新内容：

```json
{
  "todayCapture": {
    "label": "今日猎物点位",
    "placeholder": "等待锁定目标...",
    "content": "[捕获点位] 某 PDF 翻译工具在 Reddit 遭集体吐槽，平替机会出现。"
  }
}
```

- `placeholder`: 无内容时的默认占位文字
- `content`: 实际猎物信息，用户直接改这个字段即可更新页面

### 2.2 组件层 — TodayCapture.tsx

| 变更 | 说明 |
|------|------|
| Props 新增 `content?: string` | 接收实际内容 |
| 展示逻辑 | 优先显示 `content`，无内容时回退到 `placeholder` |
| 呼吸灯 | 在内容文字左侧新增一个 `size-1.5` 的 Emerald-500 圆点，使用 `animate-pulse` |

### 2.3 组件层 — HeroSection.tsx

透传 `content` 到 `TodayCapture` 组件。

---

## 三、任务 3: 视觉布局优化

### 3.1 Header 对齐 — HeroSection.tsx

**问题**: 当前 `TodayCapture` 使用 `max-w-xs`（固定 320px），而下方三列 Grid 宽度是响应式的，两者宽度不一致。

**方案**: 将 Header 区域改为与下方主 Grid 同结构的 Grid 布局：

```tsx
<header className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
  {/* 左侧：系统名称，占 2 列 */}
  <div className="lg:col-span-2 flex items-center gap-3">
    ...
  </div>
  {/* 右侧：TodayCapture，占 1 列，与下方模块等宽 */}
  <div>
    <TodayCapture ... />
  </div>
</header>
```

这样 `TodayCapture` 的宽度会与下方每一个模块的列宽完全一致，形成整齐的 Dashboard 感。

### 3.2 三模块等高 — page.tsx + CardGroup.tsx

**问题**: 三个 CardGroup 内部的卡片数量可能不同，导致列高度不一致。

**方案**: 两个层面的保证：

1. **Grid 容器** ([`src/app/page.tsx`](src/app/page.tsx)):
   ```tsx
   <main className="grid flex-1 grid-cols-1 gap-4 max-md:flex-col md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
   ```
   - 使用 `auto-rows-fr` 让所有行等高

2. **CardGroup 容器** ([`src/components/CardGroup.tsx`](src/components/CardGroup.tsx)):
   - 外层 `<section>` 添加 `h-full flex flex-col`
   - 内部卡片列表添加 `flex-1` 确保充满

---

## 四、图标映射更新

### 4.1 CardGroup.tsx

在 `iconMap` 中增加两个图标映射：

```typescript
import { Hash, Flag } from "lucide-react";

const iconMap = {
  // ... existing
  hash: Hash,
  flag: Flag,
};
```

### 4.2 DashboardCard.tsx

同样的操作，在 `iconMap` 中增加 `hash: Hash` 和 `flag: Flag`。

---

## 五、影响范围总览

| 文件 | 变更类型 | 影响 |
|------|----------|------|
| [`src/data/config.json`](src/data/config.json) | 修改 | 新增 2 个站点 + 1 个 content 字段 |
| [`src/components/TodayCapture.tsx`](src/components/TodayCapture.tsx) | 修改 | 新增 content props、展示逻辑、呼吸灯 |
| [`src/components/HeroSection.tsx`](src/components/HeroSection.tsx) | 修改 | Grid 布局重构、透传 content |
| [`src/components/CardGroup.tsx`](src/components/CardGroup.tsx) | 修改 | 新增图标映射、h-full 样式 |
| [`src/components/DashboardCard.tsx`](src/components/DashboardCard.tsx) | 修改 | 新增图标映射 |
| [`src/app/page.tsx`](src/app/page.tsx) | 修改 | 添加 `auto-rows-fr` |

**无需修改**:
- [`src/app/globals.css`](src/app/globals.css): 现有 Tailwind 变量完全够用
- [`src/app/layout.tsx`](src/app/layout.tsx): 无变更
- [`src/lib/utils.ts`](src/lib/utils.ts): 无变更

---

## 六、Mermaid 数据流图

```mermaid
flowchart LR
    A[config.json] -->|import| B[page.tsx]
    
    B --> C[HeroSection]
    C --> D[systemName]
    C --> E[TodayCapture]
    E --> F[label / placeholder / content]
    
    B --> G[CardGroup 找痛点]
    B --> H[CardGroup 抄作业]
    B --> I[CardGroup 试金石]
    
    G --> J[DashboardCard x3]
    H --> K[DashboardCard x3]
    I --> L[DashboardCard x3]
    
    L --> M1[Product Hunt]
    L --> M2[Hacker News Show HN 新增]
    L --> M3[Indie Hackers Milestones 新增]
    
    style A fill:#10b981,color:#000
    style M2 fill:#f59e0b,color:#000
    style M3 fill:#f59e0b,color:#000
```

---

## 七、执行顺序

| 步骤 | 文件 | 操作 |
|------|------|------|
| 1 | [`src/data/config.json`](src/data/config.json) | 补全试金石 + 新增 content 字段 |
| 2 | [`src/components/CardGroup.tsx`](src/components/CardGroup.tsx) | 新增图标映射 + 样式 |
| 3 | [`src/components/DashboardCard.tsx`](src/components/DashboardCard.tsx) | 新增图标映射 |
| 4 | [`src/components/TodayCapture.tsx`](src/components/TodayCapture.tsx) | 新增 content 展示 + 呼吸灯 |
| 5 | [`src/components/HeroSection.tsx`](src/components/HeroSection.tsx) | Grid 布局 + 透传 content |
| 6 | [`src/app/page.tsx`](src/app/page.tsx) | auto-rows-fr 等高 |
