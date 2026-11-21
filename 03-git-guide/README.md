# 任务 3 · 熟悉 git 基本使用

> 对应实训文档：任务 3：熟悉 git 基本使用
> 学习资料：B 站等（搜索「Git 入门」「Git 提交规范」）
> 说明：本任务的交付不是一份代码，而是**一个能看懂、能照着做的操作指南** + 本仓库真实的提交历史。仓库本身就是作业。

本目录里的 `示例仓库/` 是照着实训文档的目录规划搭出来的静态骨架，可以直接 `git init` 拿来练手。

---

## 一、为什么要有「仓库」

- 改动有记录：每一次提交都是一个可以回退的存档点，改崩了能回来。
- 面试有东西看：**绿色贡献线**（GitHub contribution graph）是学习连续性的最直观证明，大四看很加分。
- 有一个「作品门面」：README 写得好，别人点进仓库就知道你会什么。

### 仓库目录规划（实训文档参考结构）

```text
My-Study-Repo/
├── README.md                    ← 最重要！仓库首页介绍：我是谁 / 学了什么 / 怎么运行
├── .gitignore                   ← 忽略编译产物、日志、IDE 缓存、数据库配置
├── 01-C语言基础/                ← 大一：课内实验、课设
├── 02-数据结构与算法/           ← 大一下：链表、树、排序
├── 03-Python-Flask/             ← 大二：Web 后端（小的练手项目）
├── 04-Java-SpringBoot/          ← 大二下~大三：企业级开发
├── 05-前端学习/                 ← HTML / CSS / JS / Vue 练习（← 本仓库所在的位置）
├── 06-综合课程设计/             ← 课程大作业
├── 07-竞赛项目/                 ← 传智杯、计算机设计大赛
├── 08-毕业设计/                 ← 大四（建议单独仓库）
└── Notes/                       ← 学习笔记、思维导图、面试题整理
```

要点：

1. **一个方向一个目录**，目录名带序号，一眼看得出学习顺序。
2. 每个目录里都可以放一个自己的 `README.md`，说明这个方向学了什么、有哪些项目。
3. **大四毕业设计建议单独建仓库**，避免主仓库过大。

---

## 二、第一次建仓库（从零到推送）

### 1. 本地初始化

```bash
mkdir My-Study-Repo
cd My-Study-Repo
git init                     # 初始化，生成隐藏的 .git 目录
```

### 2. 配好身份（只需一次）

```bash
git config --global user.name  "你的GitHub用户名"
git config --global user.email "你的GitHub邮箱"     # 建议用 GitHub 设置里的 noreply 邮箱
git config --global init.defaultBranch main         # 新仓库默认分支用 main
```

### 3. 建 .gitignore（**先建再提交**）

```gitignore
# 编译产物
*.exe
*.obj
*.class
*.jar
dist/
build/

# 日志
*.log

# IDE 缓存
.idea/
.vscode/
*.iml

# Python
__pycache__/
*.pyc
.venv/

# 数据库 / 环境变量
*.sqlite
*.db
.env
```

> 顺序很重要：**先写 `.gitignore`，再 `git add .`**。否则密码 / 大文件一旦被提交，历史里会一直留着，清理很麻烦。
> 在 GitHub 上新建仓库时可以直接勾选模板，自动生成 Python / Java 等语言的 `.gitignore`。

### 4. 首次提交并推送

```bash
git add .
git commit -m "chore: 初始化仓库"
git remote add origin git@github.com:你的用户名/My-Study-Repo.git
git branch -M main
git push -u origin main
```

之后日常只需要：

```bash
git add .
git commit -m "feat: 新增 xxx"
git push
```

---

## 三、提交规范（实训文档要求）

### 提交信息格式

```text
<类型>: <做了什么>
```

| 类型 | 用途 | 示例 |
|---|---|---|
| `feat` | 新增功能 | `feat: 新增任务1 CSS 入门示例页` |
| `fix` | 修复 bug | `fix: 修复卡片宽度溢出问题` |
| `docs` | 修改文档 | `docs: 更新 README 的运行说明` |
| `refactor` | 重构（不改变功能） | `refactor: 拆分 style.css 为变量与组件两部分` |
| `test` | 新增测试代码 | `test: 补充表单校验用例` |
| `chore` | 杂项（依赖、配置、初始化） | `chore: 初始化仓库` |

### 三条铁律

1. **小步提交**：写完一个功能就 commit，不要攒成「一次性提交一大堆文件」。
2. **一个提交只做一件事**：修 bug 的提交里别顺手改排版，否则回退时很难拆。
3. **信息能看懂**：`update`、`修改一下`、`111` 都不合格；看信息要知道改了什么。

### 提交节奏

- 每周至少 **1~2 次**，哪怕只是一道算法题、一次页面美化。
- 形成连续的绿色贡献线 —— 这是「持续学习」最便宜的证据。

---

## 四、常用命令速查

### 状态查看

```bash
git status              # 看工作区状态（哪些改了、哪些没跟踪）
git log --oneline       # 简洁提交历史
git log --oneline --graph --all   # 带分叉的图形化历史
git diff                # 看还没 add 的改动
git diff --staged       # 看已 add 未 commit 的改动
```

### 提交

```bash
git add 文件名           # 只暂存某个文件
git add .               # 暂存当前目录所有改动（先确认 git status！）
git commit -m "feat: xxx"
git commit --amend      # 修改上一条提交（只用于还没推送的提交）
```

### 分支

```bash
git branch                     # 列出本地分支
git switch -c feat/login       # 新建并切换到分支
git switch main                # 切回 main
git merge feat/login           # 把分支合并进当前分支
git branch -d feat/login       # 删除已合并的分支
```

### 远程

```bash
git remote -v                             # 看远程地址
git push -u origin main                   # 首次推送并建立追踪
git push                                  # 之后直接推
git pull                                  # 拉取并合并
git clone git@github.com:user/repo.git    # 克隆
```

### 撤销（最常用的救命命令）

```bash
git restore 文件名              # 丢弃工作区未 add 的修改（危险，改了就没了）
git restore --staged 文件名     # 取消暂存（保留工作区改动）
git reset --soft HEAD~1         # 撤销最近一次提交，改动留在暂存区
git reset --hard HEAD~1         # 撤销最近一次提交并丢弃改动（危险）
git revert 提交哈希             # 用新提交抵消某次提交（已推送时用这个，更安全）
```

---

## 五、本仓库的真实提交历史

本仓库（`week2-training`）就是按上面的规范走出来的，可以直接 `git log --oneline` 查看：

```text
chore: 初始化第二周实训仓库（README / .gitignore / package.json）
feat: 新增任务1 CSS 入门教学页与三种引入示例
feat: 新增任务2 盒模型卡片组件（修复前/后对照）与交互演示
feat: 新增任务4 个人作品集页（语义化 + Flex）
docs: 补充各任务说明与仓库首页
```

### 一次完整的日常流程（照着敲）

```bash
# 1. 开工前先同步
git pull

# 2. 做一个小功能（比如给卡片加 hover 效果）
#    ... 写代码 ...

# 3. 看改了什么
git status
git diff

# 4. 提交
git add 02-box-model/card-after.html
git commit -m "feat: 卡片增加 hover 上浮动效"

# 5. 推送
git push
```

---

## 六、常见坑

| 现象 | 原因 | 解决 |
|---|---|---|
| `fatal: not a git repository` | 当前目录不在仓库里 | `cd` 到仓库根目录，或先 `git init` |
| `git push` 要输密码 / 被拒 | 用了 HTTPS 且没配凭证 | 改用 SSH（配 `id_ed25519` 公钥），或装 GitHub CLI 登录 |
| `error: failed to push some refs` | 远程有本地没有的提交 | 先 `git pull --rebase` 再推 |
| 提交里出现了密码 / 大文件 | `.gitignore` 没写或写晚了 | 立刻移除并改写历史（`git filter-repo`），然后**换掉泄露的密钥** |
| 中文文件名显示乱码 | `core.quotepath` 设置 | `git config --global core.quotepath false` |
| Windows 每次提示 LF/CRLF | 换行符自动转换 | 仓库加 `.gitattributes`：`* text=auto eol=lf` |

---

## 七、完成清单

- [ ] 本地仓库建好，`.gitignore` 在第一次 `git add` 之前就写好了
- [ ] 能说清「工作区 → 暂存区 → 本地仓库 → 远程仓库」的流转
- [ ] 提交信息符合 `feat / fix / docs / refactor / test` 格式，粒度小
- [ ] 至少会用一个分支做实验，再合并回 `main`
- [ ] 仓库已推送到 GitHub，能看到连续提交记录
- [ ] README 写清了「这个仓库是什么、怎么运行、学了什么」
