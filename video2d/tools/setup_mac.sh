#!/bin/bash
# 新电脑一键装环境（macOS）。在仓库根目录执行：bash video2d/tools/setup_mac.sh
set -e
if ! command -v brew >/dev/null; then
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
fi
brew install ffmpeg python@3.12 git gh || true
python3 -m pip install --upgrade pip
python3 -m pip install opencv-python numpy pillow
echo "环境就绪。下一步：gh auth login 登录 GitHub；export ARK_API_KEY=... 设置火山方舟密钥"
