#!/bin/bash

# ===================================================
# TestMine 静态文件打包脚本
# 用途：构建 Vite 项目为静态文件，准备部署到服务器
# 使用：bash deploy.sh
# ===================================================

set -e  # 任何命令失败即退出

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}================================================${NC}"
echo -e "${BLUE}  TestMine 部署构建脚本                        ${NC}"
echo -e "${BLUE}================================================${NC}"
echo ""

# ---- 1. 安装依赖 ----
echo -e "${YELLOW}▶ [1/3] 安装/更新项目依赖...${NC}"
if command -v pnpm &> /dev/null; then
    pnpm install --ignore-scripts --store-dir "$(pwd)/.pnpm-store"
elif command -v npm &> /dev/null; then
    npm install
else
    echo -e "${RED}✗ 未找到 npm 或 pnpm，请先安装 Node.js${NC}"
    exit 1
fi
echo -e "${GREEN}✓ 依赖安装完成${NC}"
echo ""

# ---- 2. 构建静态文件 ----
echo -e "${YELLOW}▶ [2/3] 构建静态文件 (vite build)...${NC}"
if command -v pnpm &> /dev/null; then
    pnpm run build
else
    npm run build
fi
echo -e "${GREEN}✓ 构建完成，输出目录：./dist${NC}"
echo ""

# ---- 3. 输出产物信息 ----
echo -e "${YELLOW}▶ [3/3] 构建产物摘要${NC}"
echo ""
if [ -d "dist" ]; then
    DIST_SIZE=$(du -sh dist | awk '{print $1}')
    FILE_COUNT=$(find dist -type f | wc -l | tr -d ' ')
    echo -e "  📦 总体积：${GREEN}${DIST_SIZE}${NC}"
    echo -e "  📄 文件数量：${GREEN}${FILE_COUNT} 个${NC}"
    echo ""
    echo -e "  主要产物："
    find dist -name "*.js" -o -name "*.css" | grep -v "assets/.*chunk" | head -10 | while read -r f; do
        SIZE=$(du -sh "$f" | awk '{print $1}')
        echo -e "    ${BLUE}${f}${NC}  (${SIZE})"
    done
fi

echo ""
echo -e "${GREEN}================================================${NC}"
echo -e "${GREEN}  ✅ 构建成功！                               ${NC}"
echo -e "${GREEN}================================================${NC}"
echo ""
echo -e "部署方式（选一种）："
echo ""
echo -e "  ${YELLOW}【Nginx】${NC}"
echo -e "  将 dist/ 目录上传到服务器，Nginx 配置示例："
echo -e "    server {"
echo -e "      root /var/www/testmine/dist;"
echo -e "      index index.html;"
echo -e "      location / {"
echo -e "        try_files \$uri \$uri/ /index.html;  # 支持 Vue Router history 模式"
echo -e "      }"
echo -e "    }"
echo ""
echo -e "  ${YELLOW}【本地预览】${NC}"
echo -e "  pnpm run preview  或  npx serve dist"
echo ""
