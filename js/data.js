/* ==========================================================================
   CDN 资源数据配置文件 - data.js  (v3 大类直接列资源，无小类)
   --------------------------------------------------------------------------
   ★ 这是整个使用页面的核心配置文件 ★

   数据结构（两层）：大类 → 资源

   【添加新资源？】找到对应大类的 resources 数组，加一条数据：
   {
       name:    "资源名称",
       version: "版本号",
       desc:    "一句话简介",
       cdnUrl:  "CDN链接（点击可跳转）",
       code:    "引入代码（一键复制）"
   }

   【添加新大类？】在 CDN_DATA 数组里加一条：
   { id:"xxx", name:"大类名", icon:"图标", desc:"描述", resources:[ {...} ] }
   ========================================================================== */

const CDN_DATA = [

    /* ========== 大类一：字体文件 ========== */
    {
        id: "fonts",
        name: "字体文件",
        icon: "Aa",
        desc: "中英文 Web 字体，在线引入提升排版美感",
        resources: [
            {
                name: "思源黑体",
                version: "latest",
                desc: "Adobe 与 Google 联合开发的开源中文字体，清晰易读",
                cdnUrl: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700&display=swap",
                code: '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700&display=swap" rel="stylesheet">'
            },
            {
                name: "思源宋体",
                version: "latest",
                desc: "优雅的中文衬线字体，适合正文与标题排版",
                cdnUrl: "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&display=swap",
                code: '<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&display=swap" rel="stylesheet">'
            },
            {
                name: "霞鹜文楷",
                version: "latest",
                desc: "基于楷书的手写风格中文字体，温润复古",
                cdnUrl: "https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css">'
            },
            {
                name: "Inter",
                version: "latest",
                desc: "现代化的无衬线英文字体，专为屏幕阅读设计",
                cdnUrl: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap",
                code: '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">'
            },
            {
                name: "Poppins",
                version: "latest",
                desc: "几何风格无衬线字体，圆润现代，适合标题",
                cdnUrl: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap",
                code: '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">'
            },
            {
                name: "Playfair Display",
                version: "latest",
                desc: "高雅的衬线字体，适合杂志风与艺术感设计",
                cdnUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap",
                code: '<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">'
            },
            {
                name: "JetBrains Mono",
                version: "latest",
                desc: "专为开发者设计的等宽编程字体，清晰美观",
                cdnUrl: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap",
                code: '<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">'
            },
            {
                name: "Fira Code",
                version: "latest",
                desc: "支持编程连字的等宽字体，代码更优雅",
                cdnUrl: "https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;700&display=swap",
                code: '<link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;700&display=swap" rel="stylesheet">'
            }
        ]
    },

    /* ========== 大类二：图片文件 ========== */
    {
        id: "images",
        name: "图片文件",
        icon: "▦",
        desc: "图标库、矢量图、背景素材等图片资源",
        resources: [
            {
                name: "Font Awesome",
                version: "6.5.1",
                desc: "最流行的矢量图标库，数千个图标即用即取",
                cdnUrl: "https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.1/css/all.min.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.1/css/all.min.css">'
            },
            {
                name: "Bootstrap Icons",
                version: "1.11.3",
                desc: "Bootstrap 官方出品的开源 SVG 图标库",
                cdnUrl: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">'
            },
            {
                name: "Remix Icon",
                version: "4.2.0",
                desc: "中性风格开源图标库，设计精美统一",
                cdnUrl: "https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css">'
            },
            {
                name: "Iconify",
                version: "4.1.1",
                desc: "统一调用 10 万+ 图标，含 Material/Tabler 等",
                cdnUrl: "https://cdn.jsdelivr.net/npm/iconify@4.1.1/dist/iconify.min.js",
                code: '<script src="https://cdn.jsdelivr.net/npm/iconify@4.1.1/dist/iconify.min.js"></script>'
            },
            {
                name: "Placeholder 占位图",
                version: "—",
                desc: "在线生成占位图片，开发测试必备工具",
                cdnUrl: "https://via.placeholder.com/600x400",
                code: '<img src="https://via.placeholder.com/600x400" alt="占位图">'
            },
            {
                name: "Picsum 真实占位图",
                version: "—",
                desc: "随机返回真实摄影图片，适合做演示",
                cdnUrl: "https://picsum.photos/600/400",
                code: '<img src="https://picsum.photos/600/400" alt="随机图片">'
            },
            {
                name: "DiceBear 头像",
                version: "9.x",
                desc: "生成手绘风格随机头像，适合用户占位",
                cdnUrl: "https://api.dicebear.com/9.x/bottts/svg",
                code: '<img src="https://api.dicebear.com/9.x/bottts/svg" alt="头像">'
            },
            {
                name: "OpenMoji 表情",
                version: "15.1",
                desc: "开源表情符号库，SVG 矢量格式",
                cdnUrl: "https://cdn.jsdelivr.net/npm/openmoji@15.1.0/color/svg/1F600.svg",
                code: '<img src="https://cdn.jsdelivr.net/npm/openmoji@15.1.0/color/svg/1F600.svg" alt="emoji">'
            }
        ]
    },

    /* ========== 大类三：主题文件 ========== */
    {
        id: "themes",
        name: "主题文件",
        icon: "◐",
        desc: "CSS 框架、UI 主题、动画库，快速美化网站",
        resources: [
            {
                name: "Bootstrap",
                version: "5.3.3",
                desc: "全球最流行的响应式前端框架，快速搭建页面",
                cdnUrl: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">'
            },
            {
                name: "Tailwind CSS",
                version: "3.4.1",
                desc: "实用优先的 CSS 框架，原子化样式极速开发",
                cdnUrl: "https://cdn.tailwindcss.com/3.4.1",
                code: '<script src="https://cdn.tailwindcss.com/3.4.1"></script>'
            },
            {
                name: "Bulma",
                version: "1.0.2",
                desc: "纯 CSS 现代框架，无需 JavaScript 依赖",
                cdnUrl: "https://cdn.jsdelivr.net/npm/bulma@1.0.2/css/bulma.min.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@1.0.2/css/bulma.min.css">'
            },
            {
                name: "Pico.css",
                version: "2.0.6",
                desc: "极简语义化 CSS 框架，无需类名即可美化",
                cdnUrl: "https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css">'
            },
            {
                name: "Animate.css",
                version: "4.1.1",
                desc: "开箱即用的 CSS 动画库，让元素动起来",
                cdnUrl: "https://cdn.jsdelivr.net/npm/animate.css@4.1.1/animate.min.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/animate.css@4.1.1/animate.min.css">'
            },
            {
                name: "AOS 滚动动画",
                version: "2.3.4",
                desc: "页面滚动触发的动画库，提升浏览体验",
                cdnUrl: "https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css">\n<script src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"></script>'
            },
            {
                name: "GSAP",
                version: "3.12.5",
                desc: "业界最强 JavaScript 动画引擎，高性能",
                cdnUrl: "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
                code: '<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>'
            },
            {
                name: "Prism.js 代码高亮",
                version: "1.29.0",
                desc: "轻量优雅的代码语法高亮库",
                cdnUrl: "https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism.min.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism.min.css">\n<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js"></script>'
            },
            {
                name: "Highlight.js",
                version: "11.9.0",
                desc: "支持 190+ 语言的自动代码高亮库",
                cdnUrl: "https://cdn.jsdelivr.net/npm/highlight.js@11.9.0/styles/github.min.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/highlight.js@11.9.0/styles/github.min.css">\n<script src="https://cdn.jsdelivr.net/npm/highlight.js@11.9.0/lib/highlight.min.js"></script>'
            },
            {
                name: "Normalize.css",
                version: "8.0.1",
                desc: "CSS 重置库，消除浏览器默认样式差异",
                cdnUrl: "https://cdn.jsdelivr.net/npm/normalize.css@8.0.1/normalize.css",
                code: '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/normalize.css@8.0.1/normalize.css">'
            },
            {
                name: "jQuery",
                version: "3.7.1",
                desc: "经典的 JavaScript 工具库，兼容性好",
                cdnUrl: "https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js",
                code: '<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>'
            }
        ]
    }
];


/* ==========================================================================
   致谢页面数据
   ========================================================================== */

/* 项目统计数据 */
const THANKS_STATS = [
    { value: "50+", label: "CDN 资源" },
    { value: "99.9%", label: "可用性" },
    { value: "免费", label: "永久免费" },
    { value: "全球", label: "节点覆盖" },
    { value: "MIT", label: "开源协议" }
];

/* 技术栈 / 致谢对象 */
const THANKS_PEOPLE = [
    { name: "jsDelivr", desc: "CDN 加速服务", url: "https://www.jsdelivr.com", tag: "CDN" },
    { name: "GitHub", desc: "代码托管平台", url: "https://github.com", tag: "托管" },
    { name: "Cloudflare", desc: "边缘网络服务", url: "https://cloudflare.com", tag: "网络" },
    { name: "Google Fonts", desc: "字体服务", url: "https://fonts.google.com", tag: "字体" },
    { name: "unpkg", desc: "npm CDN 服务", url: "https://unpkg.com", tag: "CDN" },
    { name: "Bootstrap", desc: "UI 框架", url: "https://getbootstrap.com", tag: "框架" },
    { name: "Tailwind", desc: "CSS 框架", url: "https://tailwindcss.com", tag: "框架" },
    { name: "Font Awesome", desc: "图标库", url: "https://fontawesome.com", tag: "图标" }
];

/* 支持方式 */
const SUPPORT_WAYS = [
    {
        icon: "❤️",
        title: "赞助我们",
        desc: "如果项目对你有帮助，欢迎请作者喝杯咖啡，支持持续维护",
        action: "打赏赞助",
        link: "#qrcode",
        qrcode: true   // 标记此项为赞助项，悬浮显示二维码
    },
    {
        icon: "⭐",
        title: "Star 项目",
        desc: "在 GitHub 上给项目点个 Star，让更多人看到",
        action: "前往 GitHub",
        link: "https://github.com"
    },
    {
        icon: "🐛",
        title: "反馈问题",
        desc: "发现问题或有好建议？欢迎提 Issue 告诉我们",
        action: "提交 Issue",
        link: "https://github.com/issues"
    },
    {
        icon: "🤝",
        title: "贡献代码",
        desc: "欢迎提交 PR，一起完善这个 CDN 资源库",
        action: "参与贡献",
        link: "https://github.com/pulls"
    }
];
