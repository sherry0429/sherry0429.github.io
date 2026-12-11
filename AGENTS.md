# Agent instructions for personalblogs

本文件面向在本仓库中工作的 AI/自动化代理。动手前先读“项目概览”和“修改约定”。

## 项目概览

- 这是 `sherry0429` 的个人博客：Jekyll 静态站点，线上为 GitHub Pages 用户站点 <https://sherry0429.github.io/>。
- 远程仓库：`https://github.com/sherry0429/sherry0429.github.io.git`，默认分支 `main`，`main` 即发布分支。
- 内容以中文为主：Kubernetes/运维笔记、Windows 使用技巧、小说《逆旅》章节、个人简历。
- 站点使用 minima 主题，并覆盖了文章布局、分享按钮、上一篇/下一篇导航和代码高亮资源。

## 技术栈与构建

- Jekyll 3.10 + minima 2.5.1，由 GitHub Pages（`github-pages` 232）构建；仓库没有 Gemfile/Gemfile.lock，也没有 GitHub Actions workflow，推送到 `main` 后由 GitHub Pages 按分支发布方式自动构建。
- `_config.yml` 启用了 `jekyll-feed`、`jekyll-sitemap`，并设置了 `titles_from_headings` 和 `_novels` collection。
- 站点还依赖 GitHub Pages 默认启用的插件：`jekyll-optional-front-matter`、`jekyll-default-layout`、`jekyll-titles-from-headings`、`jekyll-relative-links`。因此不少文章/页面没有 front matter，仍能按线上方式渲染。
- 不要假设直接运行 `jekyll build` 就能得到线上效果：裸 Jekyll 缺少上述 GitHub Pages 默认插件。需要本地预览时，用 `github-pages` gem（临时 Gemfile）或 Docker 安装同一套依赖。
- `_site/` 已在 `.gitignore` 中，不要提交构建产物。

## 目录与职责

| 路径 | 作用 |
| --- | --- |
| `_config.yml` | 站点标题、作者、主题、插件、collection、post 默认 tags |
| `_posts/` | 博客文章，文件名 `YYYY-MM-DD-slug.md` |
| `_novels/` | 小说《逆旅》章节 collection |
| `_layouts/post.html` | 覆盖 minima 的文章布局，接入 `css/override.css`、分享链接、上一篇/下一篇 |
| `_includes/head.html` | SEO、feed、highlight.js 资源 |
| `_includes/sharelinks.html` | 分享按钮 |
| `_includes/navlinks.html` | 上一篇/下一篇导航 |
| `archive.md` | 按 tag 分组的文章归档页 |
| `novels.md` | 小说目录页，遍历 `site.novels` |
| `resume.md` | 简历页 |
| `index.md` | 首页正文 |
| `css/override.css` | 覆盖样式 |
| `js/highlightjs/` | highlight.js 10.5.0 及 plaintext/powershell/tsql 语言包 |
| `googleed1a13ecdc9c7dc6.html` | Google 站点验证文件，勿删改 |

## 内容约定

### 博客文章

- 新建：`_posts/YYYY-MM-DD-slug.md`。
- 现有文章多数不带 front matter：标题由 `jekyll-titles-from-headings` 取正文第一个 `#` 标题；`_config.yml` 的 defaults 会给所有 post 加 `tags: Other`。
- 如需显式 front matter，使用 `layout: post`、`title`、`tags`；普通文章不要写单数 `tag`（小说才用 `tag`）。
- 正文中文；代码块标注语言；图片可直接引用 GitHub asset 外链。
- 文章会进入首页/归档和上一篇/下一篇导航；归档按 `site.tags` 分组。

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

- 主题定制优先通过 `_layouts/`、`_includes/`、`css/override.css` 覆盖，不要修改 gem 内的主题文件。
- 站内资源使用根路径（`/css/...`、`/js/...`），因为这是用户站点 `sherry0429.github.io`，不是 project pages 的子路径站点。
- 新增 Jekyll 插件前确认 GitHub Pages 支持；不支持的插件需要本地构建后推送静态文件。
- `_config.yml` 已关闭 kramdown 的语法高亮，改用 highlight.js。`_includes/head.html` 目前只加载 core + plaintext/powershell/tsql；新增其他语言时补对应语言包。
- 已知问题：`highlightAll()` 在 `head` 中立即执行，此时正文尚未解析，实际不会给代码块加高亮；如需修复，改为 `DOMContentLoaded` 后调用。
- `AGENTS.md` 会被 GitHub Pages 当作普通页面发布到 `/AGENTS.html`，并出现在站点导航；修改一级标题会改变导航文字。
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
