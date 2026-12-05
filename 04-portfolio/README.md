# 任务 4 · 综合实战：个人作品集页

> 对应实训文档：任务 4：综合实战
> 要求：**HTML + CSS + Flex** 完成一个静态作品集页面，包含导航栏、个人介绍卡片、项目展示区。

## 打开方式

直接双击 `index.html` 即可（纯静态，不依赖构建工具）。

也可以起一个本地服务：

```bash
cd week2-training
python -m http.server 5173
# 浏览器访问 http://localhost:5173/04-portfolio/
```

## 文件清单

| 文件 | 作用 |
|---|---|
| `index.html` | 页面骨骼：全部使用语义化标签 |
| `style.css` | 全部样式：外部样式表，一条 `<style>` 都没有 |
| `assets/avatar.svg` | 头像图标（手写 SVG，无位图依赖） |
| `assets/proj-*.svg` | 前四个项目卡片的缩略图（手写 SVG） |
| `assets/proj-responsive.svg` | 第五张通栏卡（05 响应式骨架）的缩略图（手写 SVG） |

## 联系信息

联系区在 `04-portfolio/index.html:304` 的 `<section id="contact">`，当前显示：

| 项 | 值 | 位置 |
|---|---|---|
| 邮箱 | `tzp6689@qq.com` | `04-portfolio/index.html:321`（链接）+ `:323`（显示） |
| GitHub | `@kimi-god` | 同区块的 `contact-list` 第 1 项 |
| 所在地 | 广东 · 中国 | 同区块的 `contact-list` 第 3 项 |

**改邮箱时两处都要动**：`:321` 的 `href="mailto:..."` 管「点一下跳到哪」，`:323` 的 `<span class="contact-value">` 管「页面上显示什么」。
只改一处就会出现「显示的是新邮箱，点下去打开的还是旧地址」——这类不一致肉眼看不出来，只能靠改的时候两处一起搜。

## 结构（语义化标签对应关系）

```text
<body>
├── <a class="skip-link">        键盘用户跳过导航
├── <header class="site-header"> 固定顶部导航
│   └── <nav class="nav">
│       ├── <a class="brand">    品牌 / 返回顶部
│       └── <ul class="nav-list"> 五个锚点
├── <main id="main">
│   ├── <section class="hero">   首屏
│   │   ├── 个人介绍卡片（头像 + 姓名 + 标签）
│   │   └── 一句话介绍 + 两个按钮 + 三个指标
│   ├── <section id="about">     关于我（<article> 正文 + <aside> 速览 <dl>）
│   ├── <section id="skills">    技能（<ul> + 进度条）
│   ├── <section id="projects">  项目展示区（5 个 <article>，最后一张通栏）
│   ├── <section id="journey">   学习路径（<ol> 有序列表 = 时间线）
│   └── <section id="contact">   联系（<ul> + 链接）
└── <footer class="site-footer">
```

**为什么这么选标签**：

- 导航用 `<nav>`：屏幕阅读器可以一键跳到导航区。
- 每个大区块用 `<section>` + `aria-labelledby` 指向自己的标题：形成清晰的标题层级。
- 每张项目卡用 `<article>`：它本身是完整、可独立分发的信息单元。
- 「速览」「技能条」这类附属信息用 `<aside>` / 带 `role="img"` 的进度条：
  `<div class="skill-bar" role="img" aria-label="熟练度 80%">` 让进度条对辅助技术有语义。
- 学习路径是**有顺序**的，所以用 `<ol>` 而不是 `<ul>`。

## Flex 用在哪（这是本任务的核心考察点）

| 位置 | 布局方式 | 关键代码 |
|---|---|---|
| 导航栏 | 左右两端对齐 | `justify-content: space-between` |
| 首屏两栏 | 自适应折行 | `display: flex; flex-wrap: wrap; gap: 32px`，两栏各 `flex: 1 1 320px / 1 1 420px` |
| 技能宫格 | 自动换行等分 | `.skills-list { display: flex; flex-wrap: wrap; gap: 18px }` + `.skill { flex: 1 1 300px }` |
| 项目区 | 两列卡片 | `.project { flex: 1 1 calc(50% - 12px) }` |
| 项目区第五张 | 通栏「下一站」卡 | `.project-wide { flex: 1 1 100%; flex-direction: row }`，900px 以下改回 `column`，缩略图恢复 `aspect-ratio: 720 / 420` |
| 卡片内部 | 纵向撑满 | `.project { flex-direction: column }` + `.project-body { flex: 1 }`，让「打开页面」按钮永远贴底 |
| 联系区 | 文案 + 联系方式两栏 | `.contact-card { justify-content: space-between }` |
| 页脚 | 左文右链接 | `.footer-nav { margin-left: auto }` |

**`flex: 1 1 300px` 是什么意思**：`flex-grow: 1` 有剩余空间就长、`flex-shrink: 1` 挤不下就缩、`flex-basis: 300px` 起始宽度 300。
配合 `flex-wrap: wrap`，容器变窄时会先换行，再收缩——这就是「不写媒体查询也能自适应」的原因。

## 响应式断点

| 断点 | 变化 |
|---|---|
| `> 900px` | 完整两栏布局，项目卡片两列 |
| `≤ 900px` | 导航换行成两行，项目卡片单列，留白收窄 |
| `≤ 600px` | 全部单列，字号下调，时间轴由横排改竖排，联系方式由左右改上下 |

还有一条 `@media (prefers-reduced-motion: reduce)`：系统开了「减少动效」时，动画和滚动平滑自动关闭。

## 调试记录（用 Chrome 改过的三处）

| 问题 | 现象 | 修法 |
|---|---|---|
| ① SVG 颜色拼错 | 一个渐变里写成了非法色值，整块背景不渲染 | 用正则扫 `#` 后面跟字母的非法色值，改成合法十六进制 |
| ② 手机上横向溢出 | 390px 宽时页面能左右拖，右侧内容被裁 | 给移动端所有 flex 子项加 `min-width: 0; max-width: 100%`，`body` 加 `overflow-x: hidden` 兜底 |
| ③ 项目缩略图加载前塌陷 | 图片没加载完时卡片高度跳动 | 给容器加 `aspect-ratio: 720 / 420` 预留高度 |

> 这三个问题的定位过程也写进了 `tools/shot.mjs` 的注释里：截图脚本早期用 `--window-size=390`，
> 但这台机器上实际渲染成了 497px 宽，导致「明明不溢出却看着溢出」。最后改用 CDP 的
> `Emulation.setDeviceMetricsOverride` 强制精确视口，才能测到真实结果。

## 检查清单

- [ ] 只用 HTML + CSS + Flex，没有引入任何框架
- [ ] 外部 CSS，`index.html` 里没有 `<style>` 标签
- [ ] 语义化标签：`header` / `nav` / `main` / `section` / `article` / `aside` / `footer`
- [ ] 导航有 5 个锚点，点击能平滑滚动到对应区块
- [ ] 个人介绍卡片包含头像、姓名、年级、标签
- [ ] 项目展示区至少 3 个，每个都有缩略图、标题、描述、标签、链接
- [ ] 窗口缩到 390px 宽时不出现横向滚动条，内容不被裁切
- [ ] 所有图片有 `alt`，所有可点击元素能用 Tab 键聚焦
- [ ] 已推送到 git 仓库
