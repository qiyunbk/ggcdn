# ⚡ CDN加速 - 公共文件CDN加速网站

> 免费、快速、稳定的公共CDN加速服务，聚合字体、图片、主题等各类前端静态资源，全球CDN节点加速，一键复制链接即用即取。

## ✨ 功能特性

- 🚀 **极速加载** - 全球CDN节点，毫秒级响应
- 🎁 **完全免费** - 所有资源永久免费，开源透明
- 📋 **一键复制** - 标准引入代码，点击即复制
- 🔍 **资源搜索** - 快速定位所需资源
- 🏷️ **分类筛选** - 字体/图片/主题分类浏览
- 🌙 **暗黑模式** - 明暗主题自由切换，自动记忆
- 📱 **响应式设计** - 完美适配手机、平板、桌面
- ⬆️ **返回顶部** - 长页面便捷回到顶部

## 📂 项目结构

```
cdn/
├── index.html          # 首页（大气风格展示）
├── usage.html          # 使用页面（资源浏览+一键复制）
├── thanks.html         # 致谢页面（项目数据/合作伙伴/支持我们）
├── css/
│   └── style.css       # 全站样式（含响应式+暗黑模式）
├── js/
│   ├── data.js         # ★ 资源数据配置（在此添加资源）
│   └── main.js         # 交互功能脚本
├── assets/             # 本地资源目录（可选）
│   ├── fonts/          # 字体文件
│   ├── images/         # 图片文件
│   └── themes/         # 主题文件
├── .gitignore          # Git忽略规则
├── README.md           # 项目说明（本文件）
└── LICENSE             # MIT开源协议
```

## 🚀 快速开始

### 本地预览

本项目是纯静态网站，无需任何构建工具。直接用浏览器打开 `index.html` 即可预览。

推荐使用本地服务器以获得最佳体验：

```bash
# 方式1：Python（需安装Python）
python -m http.server 8000

# 方式2：Node.js（需安装Node.js）
npx serve

# 方式3：VSCode 安装 Live Server 插件，右键 index.html → Open with Live Server
```

然后访问 `http://localhost:8000`

### 部署到 GitHub Pages

1. 在 GitHub 创建仓库并上传本项目代码
2. 进入仓库 **Settings → Pages**
3. Source 选择 `main` 分支，目录选 `/ (root)`
4. 保存后等待几分钟，即可通过 `https://用户名.github.io/仓库名/` 访问

## ➕ 如何添加新的 CDN 资源？

**只需修改一个文件：`js/data.js`**

打开 `js/data.js`，找到对应的分类数组（`fonts` / `images` / `themes`），在数组中添加一条数据：

```javascript
{
    name: "资源名称",        // 显示在卡片标题
    version: "版本号",       // 显示在卡片右上角
    desc: "资源简介",        // 一句话描述
    cdnUrl: "CDN链接地址",   // 实际链接，点击可跳转
    code: "引入代码",        // 代码块内容，一键复制
    linkText: "查看链接"     // 底部按钮文字（可选）
}
```

保存后刷新页面，新资源卡片会自动出现，无需修改 HTML。

### 添加全新分类

1. 在 `data.js` 的 `CDN_CATEGORIES` 数组添加分类配置
2. 在 `CDN_DATA` 对象添加同名的数据数组
3. 在 `usage.html` 的分类标签栏添加对应按钮
4. 保存刷新即可

## 🎨 自定义修改

| 想修改的内容 | 修改文件 |
|------------|---------|
| 网站颜色主题 | `css/style.css` 顶部 `:root` 变量 |
| 资源数据 | `js/data.js` |
| 页面文字内容 | 对应的 `.html` 文件 |
| 导航菜单 | 各 HTML 文件的 `.navbar-menu` 部分 |
| 页脚信息 | 各 HTML 文件的 `.footer` 部分 |
| 致谢页数据 | `js/data.js` 的 `THANKS_STATS` / `PARTNERS` / `SUPPORT_WAYS` |

## 🛠️ 技术栈

- **HTML5** - 语义化结构
- **CSS3** - CSS变量、Flexbox、Grid、动画
- **原生JavaScript** - 无任何框架依赖
- **Font Awesome** - 图标库（CDN引入）

## 📄 开源协议

本项目基于 [MIT License](./LICENSE) 开源，可自由使用、修改、分发。

## 🙏 致谢

感谢以下服务和项目支持：
- [jsDelivr](https://www.jsdelivr.com/) - CDN加速服务
- [GitHub](https://github.com/) - 代码托管
- [Google Fonts](https://fonts.google.com/) - 字体服务
- 所有开源库的作者和贡献者

## 📬 反馈与贡献

- 发现问题？[提交 Issue](https://github.com/issues)
- 技术支持   www.88pq.cn
- 想要贡献代码？欢迎提交 Pull Request
- 觉得好用？给项目点个 ⭐ Star
