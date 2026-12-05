# 任务 5 · 响应式与布局进阶（媒体查询 + Grid）

> 状态：**骨架**。结构、断点、栅格都搭好了，正文与示例留空待填。
> 主题：第三周「响应式与布局进阶」，对应实训文档里「媒体查询、Grid、移动端适配」这条线。

## 现在有什么 / 还缺什么

| 已经就位 | 还没填 |
|---|---|
| 导航、首屏、三个区块、页脚的结构 | 每个区块的正文与示例内容 |
| 三档断点规则（1024 / 768 / 480） | 断点里的真实字号、栏数、留白数值 |
| 12 列栅格标尺 + 卡片位网格 | 卡片位里的真实项目 / 截图 |
| 「当前断点」自检面板（纯 CSS 切换） | 平板档（768–1023px）的实拍截图 |
| 待填清单区块 | 清单条目的完成状态 |

占位处统一写成 `待填：…` 或「卡片标题待填」，一眼能看出哪里还没做。
桌面 1280px 与手机 390px 两档整页截图已导出在 `../docs/screenshots/responsive-*.png`，平板档等正文填完再补。

## 打开方式

直接双击 `index.html` 即可打开（纯静态，不依赖构建工具）。

也可以起本地服务，和 04 作品集同一套命令：

```bash
cd week2-training
python -m http.server 5173
# 浏览器访问 http://localhost:5173/05-responsive/
```

验证响应式：Chrome 开发者工具 `Ctrl + Shift + M` 打开设备模式，依次切 1280 / 900 / 768 / 390。
页面右上角那块「当前断点」面板会跟着变——**只靠 `@media`，没有 JavaScript**。

## 截图

Chrome 无头导出的整页渲染，和 `04-portfolio` 用同一套导出方式（仓库根目录 `npm run shot`）：

<p align="center">
  <img src="../docs/screenshots/responsive-desktop.png" alt="桌面 1280px 视口整页" width="560">
  <img src="../docs/screenshots/responsive-mobile.png" alt="手机 390px 视口整页" width="170">
</p>

左边是 1280px（三栏 + 12 列标尺），右边是 390px（导航折两行、栅格 6 列、卡片单列）。

## 文件清单

| 文件 | 作用 |
|---|---|
| `index.html` | 页面骨架：语义化标签，全部内容都是占位 |
| `style.css` | 全部样式：外部样式表，页面里没有 `<style>` 标签 |
| `README.md` | 本文件：说明骨架范围与待填项 |

没有 `assets/`：占位块全部用 CSS 画（虚线框 + 斜纹底），不依赖任何图片。

## 结构（语义化标签对应关系）

```text
<body>
├── <a class="skip-link">        键盘用户跳过导航
├── <header class="site-header"> 吸顶导航
│   └── <nav class="nav">
│       ├── <a class="brand">     返回仓库首页
│       └── <ul class="nav-list"> 三个锚点 + 上一页
├── <main id="main">
│   ├── <section class="hero">         首屏 + 断点自检面板（<aside>）
│   ├── <section id="queries">         01 媒体查询（3 张 <article>）
│   ├── <section id="grid">            02 Grid 栅格（<ol> 标尺 + 6 个 <article> 卡片位）
│   └── <section id="todo">            03 待填清单（<ul>）
└── <footer class="site-footer">
```

- 首屏的「当前断点」面板是 `<aside>`：它是辅助信息，不属于主线内容。
- 12 列标尺用 `<ol>`：列是有顺序的，`1 → 12`。
- 每个区块 `section` + `aria-labelledby` 指向自己的标题。

## Grid 用在哪（本任务的核心考察点）

| 位置 | 关键写法 | 想说明什么 |
|---|---|---|
| 首屏两栏 | `grid-template-columns: 1.15fr .85fr` | 两栏按比例分，900px 以下改 `1fr` 单列 |
| 断点卡片 | `repeat(auto-fit, minmax(260px, 1fr))` | 容器多宽就排几列，**不写断点也能自适应** |
| 12 列标尺 | `repeat(12, 1fr)` | 栅格系统的直观模型：12 等分 |
| 卡片位 | `repeat(auto-fill, minmax(240px, 1fr))` | `auto-fill` 留空位，`auto-fit` 会撑满 |
| 待填清单 | `display: grid; gap: 10px` | 只有一列时，Grid 的 `gap` 比 margin 干净 |

> 和 04 作品集的分工：04 用 Flex（一维、内容优先、靠 `flex-basis` 换行），
> 05 用 Grid（二维、先划格子再往里放）。同一套设计变量，两种布局思路。

## 断点表

| 断点 | 变化 |
|---|---|
| `> 1023px` | 首屏两栏；断点卡片自动 3 列 |
| `768 – 1023px` | 首屏仍两栏，留白收窄；断点卡片 2 列 |
| `≤ 900px` | 首屏收成单列，断点面板占满宽度 |
| `≤ 767px` | 导航换两行；12 列标尺变 6 列（后 6 格隐藏） |
| `≤ 480px` | 卡片区与断点卡片全部单列，代码块字号下调 |

另有 `@media (prefers-reduced-motion: reduce)`：系统开了「减少动效」时关掉平滑滚动与过渡。

## 待填清单

- [ ] 三套断点里补真实规则：字号、栏数、留白
- [ ] 栅格区换成真内容：至少 3 个能点开的示例
- [ ] 390px 宽下自查：没有横向滚动条、文字不被裁
- [ ] 用 DevTools 的设备模式逐个断点截图留档
- [ ] 本文件的「断点表」「检查清单」补成实数
- [ ] 完成后在仓库根 `README.md` 的目录结构里加上 `05-responsive/`

## 检查清单

- [ ] 只用 HTML + CSS + Grid（导航用 Flex），没有框架、没有 JavaScript
- [ ] 外部 CSS，`index.html` 里没有 `<style>` 标签
- [ ] 语义化标签：`header` / `nav` / `main` / `section` / `article` / `aside` / `footer`
- [ ] 断点只用 `min-width` 或只用 `max-width`，区间不重叠
- [ ] 390px 宽不出现横向滚动条
- [ ] 所有可点击元素能用 Tab 键聚焦
- [ ] 提交前把 `待填` 字样清干净
