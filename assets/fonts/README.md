# 字体文件目录

将你自己的字体文件放在此目录下，例如：

```
assets/fonts/
├── my-font.woff2
├── my-font.woff
└── my-font.ttf
```

## 引用方式

如果部署后需要引用本地字体，可以使用相对路径：

```html
<style>
@font-face {
    font-family: 'MyFont';
    src: url('assets/fonts/my-font.woff2') format('woff2');
    font-weight: normal;
    font-style: normal;
}
</style>
```

## 提示

- 优先使用 `.woff2` 格式，体积最小、加载最快
- 大字体文件建议添加到 `.gitignore` 中，避免仓库过大
- 也可以直接使用使用页面中的在线字体CDN，无需本地存放
