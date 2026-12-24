#!/usr/bin/env bash
# Installs the built site over the existing one: backup first, nothing is deleted.
#   sudo bash deploy.sh [web-directory]       install
#   sudo bash deploy.sh --rollback [web-directory]   restore the previous home page from the latest backup
set -euo pipefail
umask 022

here=$(cd "$(dirname "$0")" && pwd)
backups=${OUSIF_BACKUP_DIR:-/var/backups/ousif-site}
rollback=no
if [ "${1:-}" = "--rollback" ]; then rollback=yes; shift; fi

# The site directory is the one that already holds this document.
target=${1:-}
if [ -z "$target" ]; then
  mapfile -t found < <(find "${OUSIF_SEARCH_ROOT:-/}" \( -path /proc -o -path /sys -o -path /run -o -path /tmp -o -path /var/lib/docker -o -path /var/backups \) -prune -o -type f -name 'OUSIF新版开发说明.md' -path '*/content/*' -print 2>/dev/null)
  if [ "${#found[@]}" -ne 1 ]; then
    echo "找到 ${#found[@]} 个可能的网站目录："
    for file in "${found[@]}"; do dirname "$(dirname "$file")"; done
    echo "请把正确的目录写在命令后面：sudo bash $0 /实际/目录"
    exit 1
  fi
  target=$(dirname "$(dirname "${found[0]}")")
fi
target=$(cd "$target" && pwd)
[ -f "$target/index.html" ] || { echo "$target 里没有 index.html，不是网站目录"; exit 1; }

echo "网站目录：$target"
echo "现在的首页：$(grep -o '<title>[^<]*' "$target/index.html" | head -1 | sed 's/<title>//')"
if [ "$rollback" = yes ]; then
  latest=$(ls -1t "$backups"/*.tar.gz 2>/dev/null | head -1 || true)
  [ -n "$latest" ] || { echo "在 $backups 里没有找到备份"; exit 1; }
  read -r -p "用 $latest 恢复首页？输入 yes 继续：" answer
  [ "$answer" = yes ] || { echo "已取消，没有改动"; exit 1; }
  tar xzf "$latest" -C "$target" ./index.html
  echo "已恢复旧首页"
  exit 0
fi

[ -f "$here/dist/index.html" ] || { echo "找不到 $here/dist，请重新解压安装包"; exit 1; }
read -r -p "备份后安装新版网站？输入 yes 继续：" answer
[ "$answer" = yes ] || { echo "已取消，没有改动"; exit 1; }

stamp=$(date +%Y%m%d-%H%M%S)
mkdir -p "$backups"
tar czf "$backups/$stamp.tar.gz" -C "$target" .
echo "已备份：$backups/$stamp.tar.gz"

# Keep the previous home page reachable. The name is fixed, because the new site links to it.
previous=$target/index-2026-12-24.html
[ -e "$previous" ] || cp -p "$target/index.html" "$previous"

owner=$(stat -c %u:%g "$target/index.html")
(cd "$here/dist" && find . -type d -exec mkdir -p "$target/{}" \; && find . -type f -print0) | while IFS= read -r -d '' file; do
  install -m 644 "$here/dist/$file" "$target/$file"
  chown "$owner" "$target/$file"
done
echo "已安装 $(find "$here/dist" -type f | wc -l) 个文件"
echo "请打开网站检查。退回旧版：sudo bash $0 --rollback $target"
