# X Collapse Button - 构建说明

## ✅ 构建完成

CRX 文件已成功构建！

### 输出文件位置

```
/root/x-collapse-extension/dist/
├── x-collapse-extension-latest.crx    (符号链接到最新版本)
├── x-collapse-extension-latest.zip    (符号链接到最新版本)
├── x-collapse-extension-20260208220640.crx
└── x-collapse-extension-20260208220640.zip
```

## 安装方法

### 方法 1：加载未打包的扩展（推荐用于开发）

1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 启用右上角的 **"开发者模式"**
4. 点击 **"加载已解压的扩展程序"**
5. 选择文件夹：`/root/x-collapse-extension`
6. 完成！

### 方法 2：加载 CRX 文件（用于分发）

1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 启用右上角的 **"开发者模式"**
4. 将 `/root/x-collapse-extension/dist/x-collapse-extension-latest.crx` 拖拽到扩展页面
5. 点击 **"添加扩展程序"**
6. 完成！

## 关于无头浏览器

**说明**：构建 Chrome 扩展的 CRX 文件实际上不需要无头浏览器。CRX 文件本质上是 ZIP 压缩包，可以使用标准的 zip 工具直接创建。

当前系统 (OpenCloudOS 9) 的软件仓库中没有预装 Chromium。如果你确实需要无头浏览器（用于自动化测试、截图等），可以：

1. **使用 Puppeteer**（自动下载 Chromium）
   ```bash
   cd /root/x-collapse-extension
   npm install puppeteer
   ```

2. **手动安装 Chromium**
   - 下载适用于 Linux 的 Chromium 二进制包
   - 解压到 `/opt/chromium/` 或其他目录

3. **使用 Playwright**
   ```bash
   npx playwright install chromium
   ```

但对于构建扩展来说，当前的 zip 方案已经足够高效。

## 重新构建

如果需要重新构建（例如修改了代码）：

```bash
cd /root/x-collapse-extension
./build.sh
```

## 测试扩展

1. 安装扩展后
2. 访问 [https://x.com](https://x.com)
3. 找到带有 "Show more" 按钮的长帖子
4. 点击 "Show more" 展开
5. 帖子底部应该出现蓝色的 "收起" 按钮
6. 点击 "收起" 按钮测试功能
