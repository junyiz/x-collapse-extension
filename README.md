# X Collapse Button - Chrome Extension

给 x.com 的长帖子添加收起按钮的 Chrome 扩展。

## 功能

当你在 x.com 上点击 "Show more" 展开长帖子后，如果不想继续阅读，可以点击底部的 "收起" 按钮，立即将帖子收起。

## 安装方法

### 1. 生成图标文件（可选）

你可以创建自己的图标，或使用任意图片作为图标（16x16, 48x48, 128x128 像素的 PNG 格式）。

如果没有图标文件，可以暂时在 `manifest.json` 中删除 `icons` 字段。

### 2. 加载扩展到 Chrome

1. 打开 Chrome 浏览器
2. 在地址栏输入：`chrome://extensions/`
3. 在右上角启用 "开发者模式"（Developer mode）
4. 点击 "加载已解压的扩展程序"（Load unpacked）
5. 选择 `/root/x-collapse-extension` 文件夹
6. 扩展就安装完成了！

## 使用方法

1. 访问 [x.com](https://x.com)
2. 找到带有 "Show more" 按钮的长帖子
3. 点击 "Show more" 展开帖子
4. 帖子底部会出现一个蓝色的 "收起" 按钮
5. 点击 "收起" 按钮即可将帖子恢复到折叠状态

## 技术细节

- 使用 Manifest V3
- 监听 DOM 变化，自动检测展开的帖子
- 自动添加收起按钮
- 点击收起按钮后会自动调用 x.com 的原生收起功能

## 文件结构

```
x-collapse-extension/
├── manifest.json    # 扩展配置文件
├── content.js       # 内容脚本，实现核心功能
├── styles.css       # 样式文件
├── README.md        # 说明文档
└── icons/           # 图标文件（可选）
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## 注意事项

- 该扩展仅在 x.com 和 twitter.com 上生效
- 需要点击 "Show more" 后才会显示收起按钮
- 收起按钮会出现在帖子的底部

## 后续改进

可以添加的功能：
- 自定义按钮样式
- 快捷键收起
- 批量收起所有展开的帖子
- 记住哪些帖子被展开过
