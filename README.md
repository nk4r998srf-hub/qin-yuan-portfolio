<<<<<<< HEAD
# Qin Yuan — Personal Website

一个为 **Qin Yuan** 设计的个人主页与数字空间：现代极简、杂志编辑式排版、暖纸色与深色文字，搭配少量钴蓝与陶土橙。它既是一张个人名片，也是一本持续更新的个人杂志。

> Design with intention. Build with curiosity.

## 预览

![桌面端首页预览](docs/preview-desktop.png)

![移动端首页预览](docs/preview-mobile.png)

## 项目概览

- **定位**：个人介绍 / 作品集 / 兴趣杂志 / 随笔博客 / 联系方式
- **视觉**：米白纸张底色、杂志式网格、Fraunces 衬线标题、Manrope 正文、DM Mono 细节标签
- **主题**：浅色与深色模式，自动读取系统偏好，并记住手动选择
- **内容**：所有个人信息、项目、兴趣、文章和链接都集中在 `src/data/content.js`
- **占位内容**：示例项目、示例文章、教育经历、联系方式和社交链接均明确标注为占位，不虚构个人经历
- **图片**：全部使用项目内置的原创 SVG 插画，不依赖外部图片托管，可随时替换成自己的照片

### 页面结构

1. **Hero** — 主标题、副标题、中文辅助文案、动态日期/时间、兴趣标签、两个 CTA、抽象插画头像
2. **Ticker** — 细长的关键词滚动条，悬停暂停
3. **About** — 个人介绍、Field Notes 信息卡、理念引语、Now / Next / Always 成长路径
4. **Projects** — 三个明确标注的示例项目，包含封面、简介、技术栈、状态与链接入口
5. **Interests** — 五个兴趣领域，非对称杂志式布局
6. **Thoughts** — 三篇示例随笔；点击后以弹窗阅读全文
7. **Contact** — 反色大面板 CTA、Email / GitHub / 其他社交入口
8. **Footer** — 版权、构建信息、返回顶部

## 技术栈

| 用途 | 技术 |
| --- | --- |
| 界面 | React 19 |
| 构建 | Vite 8 |
| 样式 | Tailwind CSS 4（布局与工具类）+ 原生 CSS 设计系统 |
| 字体 | 本地打包的 Fraunces、Manrope、DM Mono（`@fontsource`） |
| 动画 | 原生 CSS + IntersectionObserver，无额外动画库 |
| 图标 | 项目内联 SVG，无图标库 |

项目没有后端、数据库或第三方统计脚本，构建产物是纯静态文件。

## 本地运行

### 环境要求

- Node.js **20.19+** 或 **22.12+**（推荐当前 LTS，例如 22 / 24）
- npm（项目使用 `package-lock.json` 锁定依赖）

### 安装与启动

```bash
cd qin-yuan-portfolio
npm install
npm run dev
```

打开终端显示的地址，默认是 <http://127.0.0.1:5173/>。

```bash
# 生产构建，输出到 dist/
npm run build

# 在本地预览构建产物
npm run preview
```

如果 5173 端口被占用：

```bash
npm run dev -- --port 5174
```

### 修改后如何调试

- 开发模式下保存文件会自动热更新；样式或交互异常时先看终端与浏览器控制台。
- 类型/语法错误会在 `npm run build` 时暴露；每次批量改完内容后建议运行一次。
- 修改 `src/data/content.js` 后若页面没有刷新，可手动刷新浏览器。
- 文章弹窗或移动端菜单打不开时，先确认浏览器支持原生 `<dialog>`（现代 Chrome、Edge、Firefox、Safari 均支持）。

## 目录结构

```text
qin-yuan-portfolio/
├─ public/
│  ├─ favicon.svg
│  └─ images/
│     ├─ hero-portrait.svg                  # 首页抽象头像插画
│     ├─ projects/
│     │  ├─ orbit.svg
│     │  ├─ paper-room.svg
│     │  └─ signal.svg                      # 三个示例项目封面
│     └─ interests/
│        ├─ technology.svg
│        ├─ music.svg
│        ├─ anime-culture.svg
│        ├─ reading.svg
│        └─ exploration.svg                 # 五个兴趣插画
├─ docs/
│  ├─ preview-desktop.png                   # README 用桌面端预览
│  └─ preview-mobile.png                    # README 用移动端预览
├─ src/
│  ├─ App.jsx                               # 页面组装与主题入口
│  ├─ main.jsx                              # React 入口、字体导入
│  ├─ index.css                             # 设计令牌、Tailwind、全部组件样式
│  ├─ components/
│  │  ├─ Navbar.jsx / MobileMenu.jsx        # 桌面导航与全屏移动菜单
│  │  ├─ Hero.jsx / Ticker.jsx
│  │  ├─ About.jsx / Projects.jsx
│  │  ├─ Interests.jsx / Thoughts.jsx
│  │  ├─ ArticleDialog.jsx                  # 随笔阅读弹窗
│  │  ├─ Contact.jsx / Footer.jsx
│  │  ├─ SmartLink.jsx                      # 真实链接 / 占位链接的统一入口
│  │  ├─ Reveal.jsx                         # 滚动淡入动画
│  │  ├─ SectionHeader.jsx / ThemeToggle.jsx
│  │  ├─ CursorFollower.jsx                 # 桌面端鼠标跟随装饰
│  │  └─ Icons.jsx
│  ├─ context/ToastContext.jsx              # 占位链接的轻提示
│  ├─ data/content.js                       # ★ 主要编辑文件
│  ├─ hooks/
│  │  ├─ useTheme.js
│  │  ├─ useActiveSection.js
│  │  └─ useLockBodyScroll.js
│  └─ lib/
│     ├─ asset.js / cn.js / format.js
├─ index.html                               # 标题、描述、favicon、无闪烁主题脚本
├─ vite.config.js
├─ jsconfig.json
├─ package.json
└─ README.md
```

## 修改指南

### 1. 基本信息和导航

编辑 `src/data/content.js`：

- `site.name` / `site.wordmark`：显示姓名和导航栏标识
- `site.portrait`：头像图片路径（相对于 `public/`）
- `site.hero.*`：主标题、副标题、中文文案、按钮、标签、头像图注、右侧小卡片
- `site.nav`：导航项与对应 section 的 `id`
- `site.ticker`：横向滚动条文案
- `site.footer.tagline`：页脚副标题

导航的平滑滚动、当前章节高亮由 `id` 自动驱动；只要保留 `about`、`projects`、`interests`、`thoughts`、`contact` 这几个 `id` 即可，改名时请同步修改 `site.nav` 和组件中的 `id`。

### 2. About — 关于我

在 `src/data/content.js` 的 `about` 对象中修改：

- `lead` / `paragraphs`：个人简介
- `facts`：页面上的 Field Notes 信息卡
- `philosophy`：理念引语
- `path`：Now / Next / Always 路径

**教育经历目前是占位**：

```js
{
  label: "Education",
  value: "Your school · programme · years",
  isPlaceholder: true,
}
```

把它替换为真实内容，并删除 `isPlaceholder: true`，卡片上的 `EDIT ME` 小标签会自动消失。示例：

```js
{ label: "Education", value: "B.S. in Computer Science · Your University · 2024–2028" }
```

`about.path` 里的三段目前是「学习状态 / 下一步 / 长期态度」，不是虚构的获奖或工作经历。可以直接替换成你的真实时间线。

### 3. Projects — 项目

示例项目在 `projects.items` 中。每个项目支持：

```js
{
  id: "my-project",
  number: "01",
  title: "Project title",
  kind: "Web app · Personal project",
  description: "一两句话介绍项目解决的问题或你学到的东西。",
  cover: "images/projects/my-project.jpg",
  coverAlt: "描述封面内容的替代文字",
  tech: ["React", "Vite", "Tailwind CSS"],
  status: "Building",
  statusTone: "blue",       // "blue" 或 "orange"
  isSample: true,           // 真实项目请删除，或设为 false
  links: [
    { label: "GitHub", href: "https://github.com/yourname/my-project" },
    { label: "Live demo", href: "https://my-project.example.com" },
  ],
}
```

- `isSample: true` 会在封面左上角显示 `SAMPLE PROJECT`。替换成真实项目后请删除这个字段，或设为 `false`。
- `links` 里的 `href` 为空字符串时，页面会把它渲染成按钮；点击后出现一条提示，告诉你在 `content.js` 里补充链接，不会跳转到虚假的地址。
- 填入真实 URL 后，按钮自动变成链接：`http(s)` 外链会在新标签页打开，`mailto:` 会唤起邮件客户端。
- 项目卡片左右交替排布，由数组顺序自动计算，不需要改模板。
- 封面建议比例 **3:2**（例如 1200×800，页面会按 16:10 裁切），格式可用 SVG、WebP、JPG、PNG。

### 4. Interests — 兴趣

编辑 `interests.items`：

```js
{
  id: "music",
  number: "02",
  title: "Music",
  kicker: "A soundtrack for everything",
  description: "……",
  image: "images/interests/music.svg",
  imageAlt: "……",
  tags: ["Indie", "Lo-fi", "Soundtracks"],
}
```

布局按顺序自动分配：桌面端第 1 项占 7 列，第 2 项占 5 列并带顶部错位，其余每项 4 列；平板为两列，手机为单列。封面建议比例 **4:3**（如 1200×900），第一张会以 **16:10** 裁切。

### 5. Thoughts — 随笔

`thoughts.items` 中的每一篇文章支持：

```js
{
  id: "my-note",
  title: "文章标题",
  date: "2026-12-08",              // ISO 日期，显示格式由页面自动生成
  category: "Learning",
  readingTime: "3 min read",
  excerpt: "列表中的摘要。",
  isSample: false,                 // 真实文章请设为 false，或删除
  body: [
    "第一段……",
    "第二段……",
  ],
  pullQuote: {
    text: "你想在正文中强调的一句话（可选）。",
    after: 1,                      // 放在 body 的第几段之后（从 0 开始）
  },
}
```

点击标题或 `Read note` 会打开原生对话框阅读全文。`isSample: true` 时列表里会出现 `SAMPLE` 标签，弹窗顶部会出现占位说明；替换成自己的文章后请去掉这两个标记，并修改 `thoughts.sampleNote`（或保留它作为提示）。

目前文章是前端数据，不会生成独立 URL，也没有 SEO 文章页。后续扩展为完整博客时，可以把 `thoughts.items` 迁移到 Markdown / MDX 或 CMS，再把弹窗换成路由页面。

### 6. Contact — 联系我

`contact.links` 中目前是占位值：

```js
links: [
  { label: "Email", value: "hello@your-domain.com", href: "" },
  { label: "GitHub", value: "github.com/yourname", href: "" },
  { label: "Other social", value: "@your-handle", href: "" },
]
```

发布前请改为真实信息，例如：

```js
links: [
  { label: "Email", value: "hello@yourname.com", href: "mailto:hello@yourname.com" },
  { label: "GitHub", value: "github.com/yourname", href: "https://github.com/yourname" },
  { label: "Other social", value: "@yourname", href: "https://www.instagram.com/yourname" },
]
```

三个 `href` 都不为空时，底部的 `Sample contact links — …` 提示会自动消失。`contact.title` 拆成了 `firstLine` / `emphasis` / `lastLine` 三个字段，方便保留斜体高亮单词的排版。

### 7. 替换图片

1. 把图片放进 `public/images/` 下（项目封面放 `projects/`，兴趣图放 `interests/`）。
2. 在 `src/data/content.js` 对应条目中把路径改成相对于 `public/` 的路径，例如 `"images/projects/my-project.webp"`。
3. 若更换头像，修改 `site.portrait` 和 `site.portraitAlt`。
4. 图片会通过 `asset()` 自动拼接 Vite 的 `base`，部署到子目录时也能正常显示。

建议体积：项目封面 ≤ 300 KB，兴趣图 ≤ 200 KB，头像 ≤ 250 KB。可以使用 [Squoosh](https://squoosh.app/) 压缩成 WebP；大图请避免直接使用未经压缩的相机原图。

当前头像是抽象插画而非真人照片；换成你自己的照片时，建议使用竖版 **4:5** 构图。

### 8. 颜色、字体与布局

设计令牌集中在 `src/index.css` 顶部：

- 浅色：`:root` 中的 `--paper`、`--ink`、`--accent`、`--warm`、`--line` 等
- 深色：`[data-theme="dark"]` 中对应覆盖
- 字体：`--font-display`（Fraunces）、`--font-sans`（Manrope）、`--font-mono`（DM Mono）、`--font-zh`（中文宋体回退）
- 间距：`--gutter`、`--section-space`、`--nav-height`、`--max-width`

修改颜色后请特别注意文字对比度。`--ink-faint` 是细节标签色，当前值已经调整到在浅色纸张背景上满足 4.5:1 的对比度；如果你把它调浅，正文小标签可能变得不易阅读。

字体在 `src/main.jsx` 中通过 `@fontsource` 引入，运行时不需要联网。想换字体时修改字体变量，并同步替换 `main.jsx` 的导入。

### 9. 标题、说明和 favicon

- 浏览器标题、SEO 描述、OG 标题/描述：`index.html`
- 地址栏图标：`public/favicon.svg`
- 主题色 meta：`index.html` 和 `src/hooks/useTheme.js` 中的 `theme-color` 值

## 占位内容与发布前清单

页面上的占位内容都被明确标注，方便发布前逐项替换：

- [ ] Hero 头像可保留插画，或替换为个人照片
- [ ] About 的 `Education` 行：填写真实学校、专业、年份，删除 `isPlaceholder`
- [ ] 三个示例项目：替换名称、文案、封面、技术栈、状态；可删除 `isSample`
- [ ] 填好每个项目的 GitHub / Live demo 链接，或删除对应 `links`
- [ ] 三篇示例文章：替换标题、日期、摘要和正文；删除 `isSample`
- [ ] 联系区 Email / GitHub / 其他社交：替换显示值与 `href`
- [ ] 检查 `index.html` 的 `<title>`、description、OG 文案
- [ ] 替换 `favicon.svg`（可选）
- [ ] 用真实内容替换 `about.lead`、`about.paragraphs`、`about.path` 等通用文案
- [ ] 运行 `npm run build`，并在手机和桌面浏览器中完整走一遍

只要保留 `isPlaceholder`、`isSample: true` 或空的 `href`，对应的标签和提示就会继续显示，提醒你还有内容没有替换。

## 部署

项目是纯静态站点，`npm run build` 后把 `dist/` 目录上传到任意静态托管即可：

- **Vercel / Netlify / Cloudflare Pages**：构建命令 `npm run build`，输出目录 `dist`
- **GitHub Pages**：把 `dist/` 发布到 Pages 分支/目录即可；`vite.config.js` 已使用相对 `base: "./"`，对项目页子路径也友好
- **自己的服务器 / NAS**：把 `dist/` 作为静态目录

部署后请在手机网络下再次打开，确认联系方式和所有外链可点击。

## 交互与实现细节

- **滚动淡入**：`Reveal` 使用 IntersectionObserver，元素第一次进入视口时加 `.is-visible`；`prefers-reduced-motion` 下直接展示。
- **导航平滑滚动**：锚点链接 + `scroll-behavior: smooth`；移动菜单使用原生 `<dialog>`，处理焦点、Esc 关闭、背景滚动锁定与焦点归还。
- **文章弹窗**：原生 `<dialog>`，支持 Esc、点击遮罩、背景滚动锁定、焦点限制在弹窗内。
- **深色模式**：`useTheme` 将选择写入 `localStorage`；`index.html` 中的内联脚本在首次绘制前设置主题，避免闪烁。
- **项目/兴趣悬停**：只对图片做轻微缩放（约 3.5%–4.5%），不改变布局；`prefers-reduced-motion` 下可通过 CSS 统一关闭过渡。
- **鼠标跟随**：仅在精细指针设备上启用；保留原生鼠标指针，纯装饰、不拦截点击；触屏和减少动态效果模式下隐藏。
- **无 JavaScript 时**：页面无法渲染 React 内容，`<noscript>` 中提供了友好提示。
- **图片**：首屏头像立即加载，下方项目/兴趣图片使用 `loading="lazy"` 与异步解码。

## 常见问题

**Q：点击项目或联系方式按钮，只弹出一条提示，没有跳转？**  
A：说明该条目的 `href` 还是空字符串，这是有意的占位行为。在 `src/data/content.js` 填入真实链接后会自动变为正常跳转。

**Q：页面底部/某些区块刚打开时是空白，滚动后才出现？**  
A：这是滚动淡入设计。如果整页工具或打印需要一次性显示全部内容，可将 `src/index.css` 中 `.reveal` 的初始 `opacity` 改为 `1`，或把 `Reveal` 组件替换为普通元素。开启系统的「减少动态效果」后，所有内容都会直接显示。

**Q：如何增加一个文章或项目？**  
A：在 `src/data/content.js` 对应数组里复制一个对象并修改字段即可；列表、弹窗、布局和高亮会自动适配。

**Q：可以把这个项目改成纯博客或其他人的主页吗？**  
A：可以。主要修改 `content.js`，样式调整集中在 `index.css` 顶部的令牌；页面结构在 `src/App.jsx` 中清晰可见。

**Q：为什么没有联系表单？**  
A：没有后端时表单通常只能做假提交。当前版本使用真实可编辑的 email / GitHub / 社交链接；需要表单时可接入 Formspree、Netlify Forms 等，并把表单放在 `Contact.jsx` 中。

## 设计说明

设计以「纸张、细线、衬线字体、蓝色与陶土橙」为核心：大标题使用 Fraunces 的斜体与粗细对比，小标签使用 DM Mono 拉开编辑感，正文使用 Manrope 保持现代与易读。布局大量使用 12 栏网格、非对称间距、编号、页边注记和反色收尾面板，让它更像一本个人杂志，而不是简历模板或 SaaS 落地页。

使用过程中如需继续调整，优先修改 `content.js`；只有在需要改变版式或视觉系统时才需要动组件和 `index.css`。
=======
# qin-yuan-portfolio
>>>>>>> d107f510bce1b93a2755d80254ed7a4ed49aae3b
