# 开发者工作室 · 第二周实训 · CSS 与 Git 基本使用

> 作者：唐泽鹏（软件工程 2026 级）　实训周期：第 2 周　预计用时：6 小时
>
> 本仓库对应实训任务的 **任务 1 ~ 任务 5**（第 5 个是第三周「响应式」）；所有网页均为纯 HTML / CSS 手写，**零外部依赖、零构建**，克隆后双击即可打开。

**🔗 在线预览：<https://kimi-god.github.io/week2-training/>**
（GitHub Pages 托管，手机电脑都能直接打开，不用下载）

![个人作品集预览（桌面）](docs/screenshots/portfolio-desktop.png)

<p align="center">
  <img src="docs/screenshots/portfolio-mobile.png" alt="个人作品集预览（手机 390px 视口）" width="300">
</p>

---

## 一、仓库结构

```text
week2-training/                    ← 第二周实训仓库（本目录，独立 git 仓库）
├── README.md                      ← 仓库首页介绍（就是你正在看的这份）
├── index.html                     ← 仓库落地页 / 站点首页（任务导航 + 页面实拍）
├── index.css                      ← 落地页样式
├── .gitignore                     ← Git 忽略规则
├── package.json                   ← 仅放两个快捷命令（本地预览 / 截图），无依赖
│
├── 01-css-basics/                 ← 任务 1：CSS 入门
│   ├── README.md                  ←  讲解 + 解答思路（图文对照）
│   ├── index.html                 ←  总览 / 教学页（三种引入、选择器优先级、基础样式）
│   └── demo/
│       ├── external.html          ←  引入方式①：外部样式表（推荐）
│       ├── internal.html          ←  引入方式②：内部样式表
│       ├── inline.html            ←  引入方式③：行内样式
│       └── base.css               ←  external.html 引用的外部样式文件
│
├── 02-box-model/                  ← 任务 2：CSS 盒模型
│   ├── README.md                  ←  四要素、标准盒 vs 怪异盒、调试与修复记录
│   ├── card-before.html           ←  卡片组件「修复前」：宽度溢出 + margin 塌陷
│   ├── card-after.html            ←  卡片组件「修复后」：box-sizing + 外边距方案
│   └── demo/
│       └── box-demo.html          ←  交互式盒模型演示（可实时调 padding/border/margin/box-sizing）
│
├── 03-git-guide/                  ← 任务 3：熟悉 git 基本使用
│   ├── README.md                  ←  仓库规划、提交规范、.gitignore、常用命令速查、每周流程
│   └── 示例仓库/                  ←  照着实训文档的目录规划搭的静态骨架（可 git init 练手）
│       ├── README.md
│       ├── .gitignore
│       ├── 01-C语言基础/ … 07-竞赛项目/
│       └── Notes/
│
├── 04-portfolio/                  ← 任务 4：综合实战 · 个人作品集页
│   ├── README.md                  ←  需求对照、技术要点、调试记录、如何改成你自己的
│   ├── index.html                 ←  语义化结构（header / nav / main / section / article / aside / footer）
│   ├── style.css                  ←  外部 CSS：变量、Flex 布局、三档响应式
│   └── assets/
│       ├── avatar.svg             ←  头像占位图（纯矢量，可直接替换成自己的照片）
│       ├── proj-*.svg             ←  前四张项目卡片的缩略图
│       └── proj-responsive.svg    ←  第五张通栏卡（05 响应式）的缩略图
│
├── 05-responsive/                 ← 第三周：响应式与布局进阶（三档断点 + 三个示例）
│   ├── README.md                  ←  做了什么、三个示例、真实断点表、自查清单
│   ├── index.html                 ←  语义化结构（导航 / 首屏 / 三张断点卡 / 标尺 / 三张示例卡 / 自查清单）
│   ├── style.css                  ←  外部 CSS：Grid 布局、三档断点、纯 CSS 断点自检面板
│   └── examples/                  ←  三个能点开的示例
│       ├── demo.css               ←    三个示例页共用的外壳样式
│       ├── columns.html           ←    示例 01：同一份内容，三档栏数（移动优先）
│       ├── type-scale.html        ←    示例 02：字号 / 留白 / 栏数对照表 + 活标本
│       └── gallery.html           ←    示例 03：auto-fit 与 auto-fill 并排对比
│
├── docs/
│   └── screenshots/               ←  各页面渲染截图（Chrome 无头导出，桌面 + 手机视口）
└── tools/
    └── shot.mjs                   ←  截图脚本（Node ≥ 21，用 CDP 精确控制视口）
```

---

## 二、任务对照表

| 任务 | 要求 | 交付位置 | 状态 |
|---|---|---|---|
| 1 · CSS 入门 | 三种引入方式、基础选择器与优先级、常用基础样式、给上周个人简介页加样式、AI 辅助流程 | `01-css-basics/` | ✅ |
| 2 · CSS 盒模型 | 四要素、标准盒 vs 怪异盒、display 转换、DevTools 调试、卡片组件与 margin 塌陷修复 | `02-box-model/` | ✅ |
| 3 · git 基本使用 | 仓库建设、目录规划、提交规范、`.gitignore`、绿色贡献线 | `03-git-guide/README.md` + 本仓库全部提交记录 | ✅ |
| 4 · 综合实战 | HTML+CSS+Flex、导航、个人介绍卡片、项目展示区、语义化标签、外部 CSS、推送到 git | `04-portfolio/` | ✅ |
| 5 · 响应式与布局进阶 | 媒体查询三档断点（真实字号/留白/栏数）、12 列 Grid 栅格、三个可打开的示例、纯 CSS 断点自检面板 | `05-responsive/` | ✅ |

---

## 三、十分钟上手

### 1. 直接看效果（零环境）

双击打开：

1. `01-css-basics/index.html` —— 先看任务 1 的知识点与实例
2. `02-box-model/card-before.html` → `card-after.html` —— 对比修复前后的差别
3. `04-portfolio/index.html` —— 最终的作品集页
4. `05-responsive/index.html` —— 第三周响应式页（拖宽/缩窄窗口，看右上角「当前断点」自己切），`examples/` 里还有三个能点开的示例

### 2. 本地起个服务器（更接近真实环境，推荐）

```bash
# 方式 A：Python（Windows / macOS 一般自带）
python -m http.server 5173

# 方式 B：VS Code 装 Live Server 插件，右键 index.html → Open with Live Server

# 方式 C：Node 22+
npm run serve
```

然后浏览器访问 <http://localhost:5173>。

### 3. 重新截一张图（可选）

```bash
npm run shot
```

---

## 四、学习路径建议

```text
任务1 认识 CSS（写三种引入 + 选择器实验）
  ↓
任务2 搞懂盒模型（用 box-demo.html 边调边看，再修卡片 bug）
  ↓
任务4 综合实战（语义化骨架 → Flex 布局 → 响应式 → 细节打磨）
  ↓
任务3 git（页面做完了才提交？不对——每完成一个小功能就 commit）
```

> 小提醒：任务 3 在目录里排在第三，但**提交应该贯穿始终**。本仓库的真实提交历史就是按「完成一小步 → commit 一次」走出来的，可以直接 `git log --oneline` 对照着看。

---

## 五、本仓库的提交规范（与 `03-git-guide` 一致）

```text
feat: 新增功能
fix: 修复 bug
docs: 修改文档
refactor: 代码重构（不改变功能，优化写法）
test: 新增测试代码
```

示例（本仓库真实历史）：

```text
feat: 新增任务1 CSS 入门教学页与三种引入示例
feat: 新增任务2 盒模型卡片组件（修复前/后对照）
feat: 新增任务4 个人作品集页（语义化 + Flex）
docs: 补充仓库根 README 与各任务说明
fix: 修复卡片宽度溢出与 margin 塌陷
```

---

## 六、自检清单

对照实训文档的要求逐条打勾：

- [x] 三种 CSS 引入方式都有可运行实例，并能说出各自适用场景
- [x] 会用元素 / 类 / ID / 组合选择器，能解释优先级 `!important > 行内 > ID > 类 > 元素`
- [x] 会给页面加字体、字号、颜色、行高、对齐、背景、边框
- [x] 讲得清 content / padding / border / margin，以及 `box-sizing: border-box` 改变了什么
- [x] 能写出「修复前 → 修复后」的 margin 塌陷对照页，并说明原因
- [x] `.gitignore` 已忽略编译产物、日志、IDE 缓存、数据库配置
- [x] 提交信息符合 `feat/fix/docs/refactor/test` 格式，粒度小
- [x] 作品集页有导航、个人介绍卡片、项目展示区，使用语义化标签与 Flex 布局

---

## 七、许可与声明

- 页面插图均为手写 SVG / CSS 绘制，无第三方素材。
- 字体使用系统中文字体栈（微软雅黑 / 苹方 / 思源黑体等），保证离线也能正常显示。
- 头像为占位矢量图，替换成自己的照片时请勿上传含隐私信息的原图。
