#!/bin/bash

# X Collapse Button Extension - Build Script

set -e

EXTENSION_DIR="/root/x-collapse-extension"
OUTPUT_DIR="$EXTENSION_DIR/dist"
OUTPUT_NAME="x-collapse-extension"
VERSION=$(date +%Y%m%d%H%M%S)

echo "================================"
echo "Building X Collapse Button Extension"
echo "================================"
echo ""

# Create output directory
mkdir -p "$OUTPUT_DIR"

# Clean previous builds
rm -f "$OUTPUT_DIR/${OUTPUT_NAME}.zip" "$OUTPUT_DIR/${OUTPUT_NAME}.crx"

# Create zip archive
echo "Creating ZIP archive..."
cd "$EXTENSION_DIR"
zip -r "$OUTPUT_DIR/${OUTPUT_NAME}-${VERSION}.zip" \
    manifest.json \
    content.js \
    -q

# Create copy as .crx (for convenience, though it's actually a zip)
echo "Creating CRX file..."
cp "$OUTPUT_DIR/${OUTPUT_NAME}-${VERSION}.zip" "$OUTPUT_DIR/${OUTPUT_NAME}-${VERSION}.crx"

# Create latest symlink
ln -sf "${OUTPUT_NAME}-${VERSION}.zip" "$OUTPUT_DIR/${OUTPUT_NAME}-latest.zip"
ln -sf "${OUTPUT_NAME}-${VERSION}.crx" "$OUTPUT_DIR/${OUTPUT_NAME}-latest.crx"

echo ""
echo "================================"
echo "Build completed!"
echo "================================"
echo ""
echo "Output files:"
ls -lh "$OUTPUT_DIR/"
echo ""
echo "================================"
echo "安装方法："
echo ""
echo "方法 1 - 加载未打包的扩展（推荐）："
echo "  1. 打开 Chrome: chrome://extensions/"
echo "  2. 启用开发者模式"
echo "  3. 点击 '加载已解压的扩展程序'"
echo "  4. 选择文件夹: $EXTENSION_DIR"
echo ""
echo "方法 2 - 加载 CRX 文件："
echo "  1. 打开 Chrome: chrome://extensions/"
echo "  2. 启用开发者模式"
echo "  3. 将 $OUTPUT_DIR/${OUTPUT_NAME}-latest.crx 拖拽到扩展页面"
echo "  4. 点击 '添加扩展程序'"
echo ""
echo "================================"
