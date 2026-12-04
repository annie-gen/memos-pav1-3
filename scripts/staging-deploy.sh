#!/usr/bin/env bash
# 预发部署脚本。部署前清理构建机日志，失败重试一次。
set -euo pipefail

find /var/log/build -type f -mtime +3 -delete || true

deploy() {
  echo "[staging] deploying ${1:-main}"
  ./scripts/deploy.sh staging "${1:-main}"
}

deploy "$@" || { echo "[staging] first attempt failed, retrying once"; sleep 30; deploy "$@"; }
