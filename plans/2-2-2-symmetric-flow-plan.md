# 2+2+2 完美对称流重构计划

## 目标概述

将全站重构为 3 板块 × 2 卡片 = 6 张卡片的完美对称窄屏流（2+2+2）。数据配置替换为 Product Hunt + 少数派 Matrix 双子星组合的「试金石」板块，并统一所有卡片的数据字段。

---

## 涉及文件与修改清单

### 1. `src/data/config.json` — 全新数据替换

用用户提供的 JSON 完全替换现有内容。关键变化：

| 变化项 | 当前（旧） | 替换后（新） |
|--------|-----------|-------------|
| 根结构 | `{ systemName, subtitle, categories[] }` | `{ Pain_Points, Reverse_Engineering, Launchpad }` |
| 分类字段 | `title, description, icon, sites[]` | `title, subtitle, items[]` |
| 条目标识 | `name, url, icon, action` | `title, desc, url` |
| 分类标识 | array 索引 | 显式键名 |

**试金石板块变更：** `创造者日报` → `少数派 Matrix`

### 2. `src/components/DashboardCard.tsx` — 降维重构

**Props 接口变更：**

```
旧: { name: string, url: string, icon: string, action: string }
新: { title: string, url: string, desc: string }
```

**具体修改：**

| 修改项 | 操作 |
|--------|------|
| `iconMap` 和所有 Lucide 图标导入 | 全部删除（卡片不再显示图标） |
| `interface DashboardCardProps` | `name` → `title`，删除 `icon`，`action` → `desc` |
| 组件函数解构 | 同步更新解构变量 |
| 图标渲染区域 | 删除整个图标容器 `<div className="relative flex size-10...">` |
| 文字渲染 | `<h3>` 显示 `{title}`，`<p>` 显示 `{desc}` |
| Hover 发光效果 | 保留（强化悬浮态反馈） |
| 布局 | 去掉 `flex items-center gap-3` 中的图标占位逻辑 |

**预期卡片结构（修改后）：**

```jsx
<Link href={url} target="_blank" ...>
  {/* Glow effect */}
  <div className="pointer-events-none ...">...</div>

  {/* 纯文本内容 — 无图标 */}
  <div className="relative min-w-0 flex-1">
    <h3 className="truncate text-sm font-semibold text-zinc-100">{title}</h3>
    <p className="truncate text-xs text-zinc-500">{desc}</p>
  </div>

  {/* Arrow indicator */}
  <ExternalLink className="relative size-4 shrink-0 text-zinc-600 ..." />
</Link>
```

### 3. `src/components/CardGroup.tsx` — 精简接口

**Props 接口变更：**

```
旧: { title: string, description: string, icon: string, sites: Site[] }
新: { title: string, subtitle: string, items: Item[] }
```

**具体修改：**

| 修改项 | 操作 |
|--------|------|
| `iconMap` 和所有 Lucide 图标导入 | 全部删除 |
| `interface Site` | 替换为 `interface Item { title: string; url: string; desc: string }` |
| `interface CardGroupProps` | 删除 `icon`，`description` → `subtitle`，`sites` → `items` |
| `GroupIcon` 行 | 删除整行 `const GroupIcon = iconMap[icon] ?? Rocket;` |
| 组标题区域 | 删除图标容器 `<div className="flex size-9...">`，改为纯文本标题行 |
| `DashboardCard` 调用 | 更新 props 映射：`name={site.name}` → `title={item.title}`，`action={site.action}` → `desc={item.desc}`，删除 `icon={site.icon}` |

### 4. `src/app/page.tsx` — 布局微调 + 数据适配

| 修改项 | 说明 |
|--------|------|
| config 导入方式 | 当前用 `import config from "@/data/config.json"` 配合 `const { systemName, subtitle, categories } = config` |
| 新数据消费 | `const config = ...` → `const { Pain_Points, Reverse_Engineering, Launchpad } = config;` |
| HeroSection | `systemName` 和 `subtitle` 不再来自 config 根级，改为硬编码字符串传递 |
| 布局宽度 | `max-w-2xl` → `max-w-xl`（满足"极简居中窄条排版"要求） |
| CardGroup 循环 | 从 `categories.map(...)` 改为三组显式渲染（或数组化） |

**HeroSection 处理方案：** 由于新 config 不再有 `systemName`/`subtitle` 根字段，直接在 `page.tsx` 中硬编码传递：

```tsx
<HeroSection systemName="独立开发雷达 v1.0" subtitle="数据驱动 · 极简狙击" />
```

### 5. `src/components/DashboardCard.tsx` — 边框对比度减弱

当前卡片在非悬浮状态已使用 `border-transparent bg-zinc-900/10`。进一步优化：

| 当前 | 修改后 | 说明 |
|------|--------|------|
| `bg-zinc-900/10` | `bg-zinc-900/5` 或保持 `bg-zinc-900/10` | 当前值已很低，如需进一步淡化可改 |
| `border-transparent` | 保持不变 | 默认无边框已满足需求 |
| `hover:border-emerald-500/40` | `hover:border-emerald-500/30` | 进一步降低 Hover 边框可见度 |

---

## 数据字段映射对照

### Category 级别

| 概念 | 旧字段 | 新字段 |
|------|--------|--------|
| 标题 | `title` | `title`（不变） |
| 描述 | `description` | `subtitle` |
| 图标标识 | `icon` (string → LucideIcon) | ❌ 移除 |
| 子条目列表 | `sites[]` | `items[]` |

### Item 级别

| 概念 | 旧字段 | 新字段 |
|------|--------|--------|
| 名称 | `name` | `title` |
| 链接 | `url` | `url`（不变） |
| 图标标识 | `icon` (string → LucideIcon) | ❌ 移除 |
| 描述/动作 | `action` | `desc` |

---

## 视觉预期

| 维度 | 修改前 | 修改后 |
|------|--------|--------|
| 板块数 | 3 | 3（不变） |
| 每板块卡片数 | 2 | 2（不变） |
| 卡片总数 | 6 | 6（不变） |
| 试金石第2张 | 创造者日报 | 少数派 Matrix |
| 卡片内图标 | 有（Lucide Icon + 绿底容器） | 无（纯文字排版，更简洁） |
| 组标题图标 | 有 | 无 |
| 布局宽度 | `max-w-2xl` | `max-w-xl`（更窄，更精致） |
| 非悬浮边框 | `border-transparent` | `border-transparent`（不变） |
| 悬浮边框透明度 | `border-emerald-500/40` | `border-emerald-500/30`（更弱） |
| 数据根结构 | `categories[]` 数组 | 具名键对象 |

---

## 执行顺序

```
1. src/data/config.json          ← 先替换数据（纯数据，无编译依赖）
2. src/components/DashboardCard.tsx  ← 再改底层卡片组件
3. src/components/CardGroup.tsx      ← 改中间层组合组件
4. src/app/page.tsx                  ← 最后改页面入口
5. 启动/刷新 dev server 验证
```

---

## Mermaid: 组件数据流

```mermaid
flowchart LR
    A[config.json] -->|Pain_Points.items[]| B[page.tsx]
    A -->|Reverse_Engineering.items[]| B
    A -->|Launchpad.items[]| B

    B -->|title, subtitle, items| C[CardGroup]
    C -->|title, url, desc| D[DashboardCard]

    D -.->|title| E[h3]
    D -.->|desc| F[p]
    D -.->|url| G[Link href]
```

---

## 风险与注意事项

1. **HeroSection 兼容性：** 当前 `HeroSection` 依赖 `systemName` 和 `subtitle` 两个 prop，新 config 根级没有这两个字段。方案：在 `page.tsx` 中硬编码传递，避免修改 `HeroSection` 组件本身。
2. **无图标设计：** 移除所有图标后卡片变为纯文字排版，需确认是否满足"深色科技风"的视觉预期。如有需要可在后续迭代中恢复少量关键图标。
3. **max-w-xl 窄屏：** 从 `max-w-2xl` 缩窄到 `max-w-xl`（448px → 576px，实际内容区收窄约 128px），需验证在 1024px+ 屏幕上的视觉效果。
