# Agent instructions for personalblogs

本文件面向在本仓库中工作的 AI/自动化代理。动手前先读“项目概览”和“修改约定”。

## 项目概览

- 这是 `sherry0429` 的个人博客：Jekyll 静态站点，线上为 GitHub Pages 用户站点 <https://sherry0429.github.io/>。
- 远程仓库：`https://github.com/sherry0429/sherry0429.github.io.git`，默认分支 `main`，`main` 即发布分支。
- 内容以中文为主：Kubernetes/运维笔记、Windows 使用技巧、小说《逆旅》章节、个人简历。
- 站点以 Jekyll + minima 作为兜底，文章/页面布局、导航、归档、404 和视觉样式均由仓库内的自定义 `_layouts`、`_includes`、`css/`、`js/` 覆盖。
- UI 支持中英双语：默认语言在浏览器端根据访客 IP 国家/地区判定（CN/HK/MO/TW 为中文，其他为英文），失败时回退到浏览器语言；手动切换会写入 localStorage。博客正文保持原文，不做自动翻译。

## 技术栈与构建

- Jekyll 3.10 + minima 2.5.1，由 GitHub Pages（`github-pages` 232）构建；仓库没有 Gemfile/Gemfile.lock，也没有 GitHub Actions workflow，推送到 `main` 后由 GitHub Pages 按分支发布方式自动构建。
- `_config.yml` 启用了 `jekyll-feed`、`jekyll-sitemap`、`jekyll-seo-tag`，并设置了 `_novels` collection、`lang: zh-CN`、`url`、`future: true` 和 `exclude: [AGENTS.md]`；所有文章/页面都有显式 front matter，不再依赖 `jekyll-optional-front-matter` 或 `titles_from_headings`。
- 本地预览：安装 Jekyll 3.10、minima 2.5.1、`jekyll-feed`、`jekyll-sitemap`、`jekyll-seo-tag`、`kramdown-parser-gfm` 后运行 `jekyll build` 或 `jekyll serve`；也可以使用 `github-pages` gem。构建产物在 `_site/`，不要提交。
- IP 语言判定由 `js/main.js` 在浏览器端请求 `https://api.country.is/`，失败时回退 `https://ipapi.co/json/`；结果缓存在 `sessionStorage`，手动选择写入 `localStorage`。GitHub Pages 是静态站点，没有服务端 IP 判定。

## 目录与职责

| 路径 | 作用 |
| --- | --- |
| `_config.yml` | 站点标题、作者、语言、URL、插件、collection、AGENTS 排除规则 |
| `_posts/` | 博客文章，文件名 `YYYY-MM-DD-slug.md` |
| `_novels/` | 小说《逆旅》章节 collection |
| `_layouts/default.html` | 全站 HTML 外壳、主题初始化、阅读进度和脚本入口 |
| `_layouts/page.html` | 普通页面布局 |
| `_layouts/home.html` | 首页布局 |
| `_layouts/post.html` | 文章/小说章节布局，接入阅读时间、分享和上下篇导航 |
| `_layouts/404.html` | 自定义 404 布局 |
| `_includes/head.html` | SEO、feed、CSS、favicon、主题和初始语言启动脚本 |
| `_includes/header.html` / `footer.html` | 全站导航、语言/主题切换、移动菜单和页脚 |
| `_includes/sharelinks.html` | 可访问的分享按钮 |
| `_includes/navlinks.html` | 上一篇/下一篇导航 |
| `_includes/reading-time.html` | 双语阅读时间估算 |
| `_includes/bilingual.html` | 生成 `data-lang="zh"` / `data-lang="en"` 的双语片段 |
| `archive.md` | 归档页：按年/月分组，并可切换到按标签分组 |
| `novels.md` | 小说目录页，遍历 `site.novels` |
| `resume.md` | 简历页 |
| `index.md` | 首页：中英双语个人介绍、精选文章和关注领域 |
| `404.html` | 自定义 404 页面 |
| `css/site.css` / `css/syntax.css` | 全站设计系统和 Rouge 语法高亮主题 |
| `js/main.js` | 语言/IP 判定、主题切换、移动菜单、复制代码、阅读进度、滚动显现、归档标签页 |
| `favicon.svg` | 站点图标 |
| `googleed1a13ecdc9c7dc6.html` | Google 站点验证文件，勿删改 |

## 内容约定

### 博客文章

- 新建：`_posts/YYYY-MM-DD-slug.md`。
- 每篇文章都使用显式 front matter：`layout: post`、`title`、`description`、`tags`；正文不要再重复一级标题，布局会渲染 `title`。
- `tags` 用于归档的标签分组，请使用有意义的英文标签（如 `Kubernetes`、`Storage`、`Networking`）；不要写单数 `tag`（小说才用 `tag`）。
- 正文中文；代码块标注语言，服务端使用 Rouge 高亮；图片可直接引用 GitHub asset 外链。
- 写作时避免“不是……而是”句式和比喻，使用直接、具体的陈述；标题使用陈述句，避免反问式标题（如“为什么……”“可以做什么”）；每个主题拆成系列文章，按时间从易到难。
- 正文关键字可以用 `**加粗**`，风险或关键结论可以用 `<span class="text-red">红色强调</span>`；样式在 `css/site.css` 的 `.text-red` 中维护。
- 新闻段落要为每条新闻附公开来源链接；链接必须与新闻内容一致，避免引用不存在的报道。
- 算法文章给出原理、复杂度分析和可运行 Go 代码；代码块标注 `go`。代码中出现 Liquid 特殊字符（如 `{{`）时，用 `{% raw %}` 包裹。
- 文章会进入首页/归档和上一篇/下一篇导航；归档同时支持按年/月和按标签查看。
- 博客正文不要求双语；新增文章按原文语言写作即可，UI 文案由 `bilingual.html` 提供中英两版。
- 2026 年系列按 C1K/C10K、DaemonSet 节点监控、MiniMind IP 地理玩具模型、IP 维度数据库四条线展开，按日期从基础到进阶排列；算法与数据结构系列 12 篇放在 2022 年。目前共 63 篇，其中 2026 系列 48 篇。

### 小说章节

- 新建：`_novels/YYYY-MM-DD-章节名.md`。
- front matter 固定为：

  ```yaml
  ---
  layout: post
  title: "章节名"
  tag: 逆旅
  ---
  ```

- `novels.md` 会自动遍历 `site.novels` 列出章节；小说使用单数 `tag`，不要改成 `tags`。

## 修改约定

- 主题定制优先通过 `_layouts/`、`_includes/`、`css/`、`js/` 覆盖，不要修改 gem 内的主题文件。
- 站内资源使用 `relative_url` 生成路径，兼容用户站点根路径和未来可能的自定义域名。
- 新增 Jekyll 插件前确认 GitHub Pages 支持；不支持的插件需要本地构建后推送静态文件。
- 代码高亮由 Rouge 服务端完成，`_config.yml` 不要重新关闭 kramdown 高亮；样式在 `css/syntax.css`，新增语言无需额外 JS 包。
- 新增或修改 UI 文案时使用 `{% include bilingual.html zh="..." en="..." %}`，不要只写一种语言；`css/site.css` 通过 `html[data-lang]` 控制显示。
- 语言切换、IP 判定和动态按钮文案在 `js/main.js` 的 `labels` 与 `applyLanguage()` 中维护；修改时同时验证中文、英文、IP 判定失败回退和手动切换持久化。
- 语言判定只影响 UI，不要自动翻译博客正文；文章标题和正文保持作者原文。
- `AGENTS.md` 已通过 `_config.yml` 的 `exclude` 排除，不会发布到 `/AGENTS.html`，也不在站点导航中。
- 交互逻辑集中在 `js/main.js`：语言/IP 判定、主题切换、移动菜单、复制代码、阅读进度、滚动显现、归档标签页。修改时保持键盘可访问性和 `prefers-reduced-motion` 支持。
- 不要删除 `.dsh-cloud.json`（工作区插件标记）和 `googleed1a13ecdc9c7dc6.html`。

## 工作区与 Git

This workspace is one Git repository. Tasks are Git branches, not separate repositories.

- Work on the branch assigned to the task by the workspace-calendar plugin. Do not switch branches or create a new repository unless the task requires it.
- Use the task's worktree as the working directory. Keep changes scoped to the workspace.
- Do not rewrite README.md or AGENTS.md unless the task requires it; the plugin generates them once.
- Keep the repository history readable: commit coherent changes with descriptive messages.
- The workspace calendar panel lists tasks and their branches; use it to open a task's conversation or VS Code worktree.

### Cloud workspace

This workspace is a 云·大肥鱼工作区 managed by the workspace-calendar plugin. The GIT map panel lists its cloud-repository status.

<!-- dsh-cloud-workspace: managed by dsh-dafeiyu-workspace -->

### Git push and credentials

- The plugin's GitHub token lives in the DSH credential store, not in the system Git credential manager.
- Prefer the plugin sync action (GIT map or workspace menu → 同步) or let the plugin push; it applies the token as a transient HTTP header.
- A raw `git push`, `git fetch`, or `git ls-remote` in a shell uses the system Git credential helper and may pop a GitHub login dialog or fail with "could not read Username". That does not mean the plugin token is missing.
- If a manual push is required, configure Git credentials or use the plugin sync action instead.

<!-- dsh-git-push-note -->

This file is generated once by the plugin. Edit it freely; the plugin will not overwrite an existing file.
