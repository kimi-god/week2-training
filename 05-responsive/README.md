# 任务 5 · 响应式与布局进阶（媒体查询 + Grid）

> 状态：**已填满**。三档断点的数值是真的，三张示例卡都能点开。
> 主题：第三周「响应式与布局进阶」，对应实训文档里「媒体查询、Grid、移动端适配」这条线。

## 这一版做了什么

| 区块 | 这一版 |
|---|---|
| 三档断点 | 每张卡补了真实规格：内容区宽度、左右留白、区块间距、卡片栏数、字号 |
| 三个示例 | `examples/` 下三个能点开的页面：栏数切换、字号留白对照、Grid 自动排列 |
| 12 列标尺 | 保留：桌面/平板 12 列，手机收到 6 列 |
| 断点自检面板 | 保留：三行芯片只亮一行，纯 `@media`，没有 JavaScript |
| 自查清单 | 四条已勾（这一版做到的），两条留空（下一轮自己的活） |

还留给下一轮：把三个示例换成自己的项目文案、补一张平板档（768–1023px）的实拍截图。

## 打开方式

直接双击 `index.html` 即可打开（纯静态，不依赖构建工具）。

也可以起本地服务，和 04 作品集同一套命令：

```bash
cd week2-training
python -m http.server 5173
# 浏览器访问 http://localhost:5173/05-responsive/
```

三个示例页在 `examples/` 子目录里，双击也能直接打开；「返回任务 5」用的是相对链接，
`file://` 与本地服务下都有效。

验证响应式：Chrome 开发者工具 `Ctrl + Shift + M` 打开设备模式，依次切 1280 / 900 / 768 / 390。
页面右上角那块「当前断点」面板会跟着变——**只靠 `@media`，没有 JavaScript**。

## 截图

Chrome 无头导出的整页渲染，和 `04-portfolio` 用同一套导出方式（仓库根目录 `npm run shot`）：

<p align="center">
  <img src="../docs/screenshots/responsive-desktop.png" alt="桌面 1280px 视口整页" width="560">
  <img src="../docs/screenshots/responsive-mobile.png" alt="手机 390px 视口整页" width="170">
</p>

左边是 1280px（三栏示例卡 + 12 列标尺），右边是 390px（导航折两行、栅格 6 列、卡片单列）。

## 文件清单

| 文件 | 作用 |
|---|---|
| `index.html` | 主页：三张断点卡、12 列标尺、三张示例卡、自查清单 |
| `style.css` | 主页全部样式：外部样式表，页面里没有 `<style>` |
| `examples/demo.css` | 三个示例页共用的外壳样式 |
| `examples/columns.html` | 示例 01：同一份内容，三档栏数（移动优先的 `min-width` 写法） |
| `examples/type-scale.html` | 示例 02：三档的字号、留白、栏数对照表 + 活标本 |
| `examples/gallery.html` | 示例 03：`auto-fit` 与 `auto-fill` 并排对比 |
| `README.md` | 本文件 |

没有 `assets/`：缩略预览和勾选方框全部用 CSS 画，不依赖任何图片。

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
│   ├── <section id="queries">         01 媒体查询（3 张 <article> + <dl> 规格）
│   ├── <section id="grid">            02 Grid 栅格（<ol> 标尺 + 3 张 <a> 示例卡）
│   └── <section id="todo">            03 自查清单（<ul>）
└── <footer class="site-footer">
```

- 首屏的「当前断点」面板是 `<aside>`：它是辅助信息，不属于主线内容。
- 12 列标尺用 `<ol>`：列是有顺序的，`1 → 12`。
- 断点规格用 `<dl>`：名称与数值是成对的，比一堆 `<p>` 更好读。
- 示例卡整张是 `<a>`：卡片本身就是入口，不用再单独放一个按钮。

## 三个示例分别演示什么

| 示例 | 核心写法 | 一句话 |
|---|---|---|
| 01 栏数 | 基础 1 栏 → `@media (min-width: 768px)` 2 栏 → `@media (min-width: 1024px)` 3 栏 | 移动优先：从小到大叠，规则不会互相覆盖 |
| 02 字号留白 | `clamp(34px, 5vw, 56px)` + 三档 `--pad-x` / `--section-gap` | 窄屏先收留白，最后才动字号 |
| 03 栅格 | `repeat(auto-fit, minmax(200px, 1fr))` 与 `auto-fill` 并排 | 空轨道收掉还是留着，只差一个关键字 |

示例 01 故意只用 `min-width`（移动优先），和主页布局用的 `max-width` 递进写法互为对照。
主页页首那三枚断点芯片是另一种用法：三段互斥区间各亮一枚，所以写成了「`min-width` / 区间 / `max-width`」三条，不算混写。

## Grid 用在哪（本任务的核心考察点）

| 位置 | 关键写法 | 想说明什么 |
|---|---|---|
| 首屏两栏 | `grid-template-columns: 1.15fr .85fr` | 两栏按比例分，900px 以下改 `1fr` 单列 |
| 断点卡片 | `repeat(auto-fit, minmax(260px, 1fr))` | 容器多宽就排几列，**不写断点也能自适应** |
| 12 列标尺 | `repeat(12, 1fr)` | 栅格系统的直观模型：12 等分 |
| 示例卡 | `repeat(auto-fit, minmax(280px, 1fr))` | 桌面 3 栏、平板 2 栏；手机上再显式补一条 `1fr` |
| 自查清单 | `display: grid; gap: 10px` | 只有一列时，Grid 的 `gap` 比 margin 干净 |

> 和 04 作品集的分工：04 用 Flex（一维、内容优先、靠 `flex-basis` 换行），
> 05 用 Grid（二维、先划格子再往里放）。同一套设计变量，两种布局思路。

## 断点表（真实数值）

| 断点 | 内容区 | 区块间距 | 卡片 / 尺子 | 字号 |
|---|---|---|---|---|
| `> 1023px` | 1120px，左右 24px | 84px | 3 栏 / 12 列 | 正文 16px · 大标题 56px |
| `768 – 1023px` | 满宽，左右 24px | 64px | 2 栏 / 12 列 | 正文 16px · 大标题 5vw ≈ 38–51px |
| `≤ 900px` | 首屏收成单列，断点面板最宽 520px | 64px | — | — |
| `≤ 767px` | 满宽，左右 18px | 52px | 1 栏 / 6 列 | 正文 16px · 导语 16px · 大标题 34px |
| `≤ 480px` | 断点卡片单列，代码块 11.5px | 52px | 1 栏 | — |

桌面这一档**不写媒体查询**，数值就是 `:root` 里的默认值；下面两档只覆盖需要收的那几个变量。
另有 `@media (prefers-reduced-motion: reduce)`：系统开了「减少动效」时关掉平滑滚动与过渡。

## 自查清单

- [x] 三套断点里补真实规则：字号、栏数、留白
- [x] 栅格区换成真内容：三张卡都能点开
- [x] 390px 宽下自查：没有横向滚动条、文字不被裁
- [x] 本文件的「断点表」补成实数
- [ ] 把三个示例改成自己的项目，换掉示例文案
- [ ] 补一张平板档（768–1023px）的实拍截图

## 检查清单

- [x] 只用 HTML + CSS + Grid（导航用 Flex），没有框架、没有 JavaScript
- [x] 外部 CSS，`index.html` 里没有内联样式表，也没有 `style` 属性
- [x] 语义化标签：`header` / `nav` / `main` / `section` / `article` / `aside` / `footer`
- [x] 断点区间不重叠：768–1023 与 <768 各自闭合，不会同时命中
- [x] 390px 宽不出现横向滚动条
- [x] 所有可点击元素能用 Tab 键聚焦（`:focus-visible` 有描边）
- [x] 页面里没有 `待填` 字样
