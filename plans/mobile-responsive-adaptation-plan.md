# 移动端响应式适配计划

## 现状分析

通过阅读所有相关组件，当前响应式状态如下：

| 文件 | 当前问题 |
|------|---------|
| `page.tsx` | 容器 `px-6 py-6 gap-6` 在移动端过大；网格含冲突的 `max-md:flex-col`；缺少 `overflow-x-hidden` |
| `HeroSection.tsx` | `mb-12`（3rem=48px）在移动端过大 |
| `DashboardCard.tsx` | 有 `hover` 效果但无 `active` 触控反馈，移动端点击无视觉响应 |
| `layout.tsx` | body 未设 `overflow-x-hidden`，内容溢出时可能出现横向滚动条 |
| `globals.css` | 无安全区（safe-area）适配 |

---

## 修改方案

### 1. [`page.tsx`](src/app/page.tsx) — 主页面容器与网格

```diff
- <div className="mx-auto flex min-h-dvh max-w-5xl flex-col gap-6 px-6 py-6">
+ <div className="mx-auto flex min-h-dvh max-w-5xl flex-col gap-4 px-4 py-4 overflow-x-hidden md:gap-6 md:px-8 md:py-6">

- <main className="grid flex-1 auto-rows-fr grid-cols-1 gap-4 max-md:flex-col md:grid-cols-2 lg:grid-cols-3">
+ <main className="grid flex-1 auto-rows-fr grid-cols-1 gap-3 md:gap-4 md:grid-cols-2 lg:grid-cols-3">
```

**改动说明**：
- `px-4 md:px-8` — 移动端缩窄水平内边距，大屏恢复呼吸感
- `py-4 md:py-6` — 移动端压缩垂直内边距
- `gap-4 md:gap-6` — 移动端压缩各模块间距
- `overflow-x-hidden` — 杜绝横向滚动
- **移除** `max-md:flex-col` — 该 class 与 `grid grid-cols-1` 冲突，会在 `max-md` 断点下将 grid 切换为 flex，导致布局异常
- `gap-3 md:gap-4` — 移动端卡片间间距进一步缩小

### 2. [`HeroSection.tsx`](src/components/HeroSection.tsx) — 头部间距

```diff
- <header className="mb-12">
+ <header className="mb-6 md:mb-12">
```

**改动说明**：移动端将 `mb-12`（48px）缩小为 `mb-6`（24px），减少不必要的滚动距离。

### 3. [`DashboardCard.tsx`](src/components/DashboardCard.tsx) — 触控反馈

```diff
  className={cn(
    "group relative overflow-hidden rounded-xl border p-4 transition-all duration-300",
    "border-zinc-800/30 bg-zinc-900/80",
    "hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]",
+   "active:bg-zinc-800/50 active:scale-[0.98]",
    "flex items-center gap-3"
  )}
```

**改动说明**：
- `active:bg-zinc-800/50` — 手指按下时背景色加深，提供触觉反馈
- `active:scale-[0.98]` — 按下时微缩，模拟物理按键感（可选，建议添加）

> 卡片本身已使用 `<Link>` 包裹，**整个卡片区域都是可点击的**，无需修改此逻辑。

### 4. [`layout.tsx`](src/app/layout.tsx) — 全局溢出控制

```diff
- <body className="h-full bg-[#0a0a0a] text-zinc-100">{children}</body>
+ <body className="h-full overflow-x-hidden bg-[#0a0a0a] text-zinc-100">{children}</body>
```

**改动说明**：在 body 层设置 `overflow-x-hidden` 作为全局兜底，防止任何子元素导致横向滚动。

### 5. [`globals.css`](src/app/globals.css) — 安全区适配（可选增强）

建议在 body 样式中增加安全区 padding，适配 iPhone 刘海屏/底部指示条：

```css
body {
  background: var(--color-background);
  color: var(--color-foreground);
  font-family: var(--font-sans), Arial, Helvetica, sans-serif;
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}
```

---

## 涉及文件清单

| # | 文件 | 改动类型 | 风险等级 |
|---|------|---------|---------|
| 1 | `src/app/page.tsx` | 容器内边距 + 网格 class 清理 + 溢出控制 | 低 |
| 2 | `src/components/HeroSection.tsx` | 间距调整 | 低 |
| 3 | `src/components/DashboardCard.tsx` | 添加 active 状态 | 低 |
| 4 | `src/app/layout.tsx` | 添加 overflow-x-hidden | 低 |
| 5 | `src/app/globals.css` | 安全区适配（可选） | 低 |

---

## 验证步骤

1. 在 Chrome DevTools 中模拟 iPhone SE / iPhone 14 Pro / iPad 等设备
2. 确认无横向滚动条
3. 确认卡片按下时有背景色反馈
4. 确认网格在移动端单列、平板双列、大屏三列
5. 确认微信内置浏览器（X5内核）表现正常
