# 任务 2 · CSS 盒模型

> 对应实训文档：任务 2：CSS 盒模型
> 前置：任务 1（CSS 入门）已完成

## 本任务的四个要求

1. 盒模型四要素：`content` 内容、`padding` 内边距、`border` 边框、`margin` 外边距
2. 标准盒模型 vs 怪异盒模型 `box-sizing`
3. 块级元素、行内元素、行内块元素的特点与转换（`display`）
4. Chrome 开发者工具：Elements 面板查看盒模型、实时修改样式调试

实操部分：**卡片组件制作**（个人信息卡片），调试 **margin 塌陷** 问题。AI 辅助：让 AI 定位 margin / padding 样式 bug，给出修复方案。

---

## 文件清单

| 文件 | 作用 |
|---|---|
| `card-before.html` | **故意写坏**的信息卡片：三个真实盒模型 bug 的现场 |
| `card-after.html` | 修复后的版本，逐条对照「修复前 → 修复后」 |
| `demo/box-demo.html` | **交互式盒模型演示**：拖滑块实时调 width / height / padding / border / margin，勾选 box-sizing 看差异 |

**怎么看**：先打开 `card-before.html` 找 bug → 再看 `card-after.html` 对答案 → 最后玩 `demo/box-demo.html` 把概念吃透。

---

## 一、盒模型的四层结构

从里到外：

```text
┌─────────────────────────────────────────┐
│                 margin                   │  ← 与邻居的距离，不画背景
│   ┌─────────────────────────────────┐   │
│   │             border               │   │  ← 边框，占空间
│   │   ┌─────────────────────────┐   │   │
│   │   │         padding          │   │   │  ← 内容到边框的内留白，画背景
│   │   │   ┌─────────────────┐   │   │   │
│   │   │   │     content      │   │   │   │  ← 文字 / 图片所在地
│   │   │   └─────────────────┘   │   │   │
│   │   └─────────────────────────┘   │   │
│   └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

| 层 | CSS 属性 | 会不会撑大元素（content-box 下） | 背景画不画 |
|---|---|---|---|
| content | `width` / `height` | 本体 | 被内容占据 |
| padding | `padding`（上右下左可分别设） | **会** | **会**（画到 padding 外沿） |
| border | `border` | **会** | 边框区域 |
| margin | `margin` | 不影响自身尺寸 | **不画** |

一句话记忆：**背景画到 border 内侧，margin 是透明的空白。**

---

## 二、标准盒 vs 怪异盒（box-sizing）

### 关键区别

设 `width: 300px; padding: 20px; border: 5px solid;`

| 模式 | `width` 指什么 | 实际占位宽度 | 你想要的 300px 是这个吗 |
|---|---|---|---|
| `content-box`（**默认**） | 只有内容区 | `300 + 20×2 + 5×2 = 350px` | ❌ 变胖了 |
| `border-box`（**推荐**） | 内容 + padding + border | `300px` | ✅ 就是 300 |

### 推荐写法（每个项目的起手式）

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

### 为什么推荐 border-box

1. **所见即所得**：写多少就是多少，改 padding 不用重算 width。
2. **布局可预测**：栅格 / Flex 子项不会因为 padding 溢出容器。
3. **响应式友好**：配合百分比宽度时，不会出现「100% 再加 padding 就爆掉」。
4. 实际上绝大多数 UI 框架（Bootstrap、Tailwind 的 preflight）都默认这么做。

⚠️ 注意：`box-sizing` 不继承，所以要写成通配选择器（或放进 `:root` 统一策略），并且要包含伪元素。

---

## 三、块级 / 行内 / 行内块

| 类型 | 代表标签 | 独占一行 | 能设 width/height | 能设上下 margin/padding | 默认 display |
|---|---|---|---|---|---|
| 块级块 | `div` `p` `h1` `section` | ✅ | ✅ | ✅ | `block` |
| 行内 | `span` `a` `strong` `em` | ❌ 并排 | ❌（设了也不生效） | ❌ 上下无效 / 左右有效 | `inline` |
| 行内块 | `img` `input` `button` | ❌ 并排 | ✅ | ✅ | `inline-block` |

### 转换

```css
.inline-item  { display: inline; }        /* 变成行内 */
.block-item   { display: block; }         /* 变成块级 */
.inline-block { display: inline-block; }  /* 能并排、又能设尺寸 */
```

**实战最常见的坑**：给 `span` 设 `width: 100px` 不生效 → 因为它默认 `display: inline`，需要改成 `inline-block` 或 `block`。

---

## 四、Chrome DevTools 查看盒模型

### 操作路径

1. 右键目标元素 → **检查**（或 `F12` → Elements）
2. 右侧 **Styles** 面板底部有一个**盒模型方块图**（Layout 面板里也有）
3. 鼠标悬停元素时，页面会高亮：
   - 蓝色 = content
   - 绿色 = padding
   - 黄色 = border
   - 橙色 = margin

### 三个常用技巧

| 操作 | 作用 |
|---|---|
| 勾选 `Computed` 标签 | 看最终生效的 `width` / `height`（含/不含 padding 一目了然） |
| 直接用鼠标拖 `width` 的数字 | 实时预览尺寸变化 |
| 顶部 Device Toolbar（`Ctrl+Shift+M`） | 切手机宽度测响应式 |

---

## 五、margin 塌陷（重点）

### 现象

父子元素之间**没有 padding、没有 border、没有 inline 内容**隔开时，子元素的 `margin-top` 会和父元素的上外边距**合并**：

```html
<div class="parent">        <!-- 没有 padding / border -->
  <h2 class="title">标题</h2>
</div>
```

```css
.title { margin-top: 26px; }  /* 本意：标题离父元素顶部 26px */
```

结果：**父元素自己整体往下移 26px**，标题紧贴父元素顶部。这不是浏览器的 bug，是 CSS 规范里 margin collapsing（外边距合并）的正常行为。

### 三种修复方式（任选其一）

```css
/* 方案 A：给父元素加一点点 padding */
.parent { padding-top: 1px; }

/* 方案 B：给父元素加透明边框 */
.parent { border-top: 1px solid transparent; }

/* 方案 C：让父元素建立 BFC */
.parent { overflow: hidden; }   /* 或 display: flow-root; */
```

> `display: flow-root` 是专门为「创建 BFC 又不想副作用」设计的，比 `overflow: hidden` 更干净。

### 其他会塌陷的场景

- **相邻兄弟**：两个块级元素，上元素的 `margin-bottom` 与下元素的 `margin-top` 合并成较大者。
- **空元素**：一个没有内容、没有 padding / border 的元素，上下 margin 会自己合并。

### 用 gap 代替相邻 margin（更现代的写法）

```css
.list {
  display: flex;
  flex-direction: column;
  gap: 26px;          /* 不用写 margin，也不会有「最后一个多出间距」的尾巴问题 */
}
```

---

## 六、本次实操的 bug 与修复记录

### 修复前（`card-before.html`）的三个 bug

| # | 现象 | 原因 |
|---|---|---|
| ① | 写 `width: 400px`，真实占 460px，在 460px 容器里贴边溢出 | `content-box` 下 width 只算内容区，加 padding（26×2）+ border（4×2） |
| ② | 给面板内标题设 `margin-top: 26px`，结果整个面板被推下去、标题贴顶 | 父子 margin 塌陷，父元素没有 padding / border 隔开 |
| ③ | 改 padding 就得重算 width | 依赖手算尺寸，不可维护 |

### 修复后（`card-after.html`）的三条改动

| # | 修法 | 效果 |
|---|---|---|
| ① | `*, *::before, *::after { box-sizing: border-box; }` | 写 400 就是 400（含 padding / border） |
| ② | 给父级加 `padding-top: 1px` 或 `overflow: hidden` | 子元素 margin-top 正常生效，不再穿透 |
| ③ | 纵向列表用 `flex + gap` 代替 `margin-bottom` | 间距由容器统一管理，末项不残留间距 |

### AI 辅助定位 bug 的提示词（可复用）

```text
我有一个个人信息卡片，父容器 460px 宽，卡片写了 width:400px、padding:26px、
border:4px，但实际占了 460px 导致贴边溢出。
请分析原因，给出最小改动的修复方案，并说明 box-sizing 的影响。
另外卡片内部标题的 margin-top:26px 没有生效，整个面板被推下去了，这又是为什么？
```

AI 的常见回答能命中 `content-box`，但**「margin 塌陷」经常被漏掉或答错**——这正是需要人工审阅、并用 DevTools 自己验证的地方。

---

## 七、完成清单

- [ ] 能画出盒模型四层结构图，说出哪层画背景、哪层不占自身尺寸
- [ ] 能口算 `content-box` / `border-box` 下同一个元素的真实占位宽度
- [ ] 知道 `box-sizing: border-box` 为什么应该作为项目起手式，以及要带上伪元素
- [ ] 能说出块级 / 行内 / 行内块的区别，会把 `span` 转成 `inline-block`
- [ ] 会用 DevTools 的盒模型方块图看 content / padding / border / margin
- [ ] 能解释 margin 塌陷的触发条件，写出至少两种修复方式
- [ ] 卡片组件的 bug 已在 `card-after.html` 中修好，并能说清每处改动的理由
- [ ] 改动已 commit，信息符合 `fix:` 格式
