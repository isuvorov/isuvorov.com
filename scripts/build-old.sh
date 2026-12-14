#!/usr/bin/env bash
set -euo pipefail

repo="$(cd "$(dirname "$0")/.." && pwd)"
commit=837ecb2
base=/old
work="$(mktemp -d)"
target="$repo/public$base"

cleanup() {
  git -C "$repo" worktree remove --force "$work/src" >/dev/null 2>&1 || true
  rm -rf "$work"
}
trap cleanup EXIT

git -C "$repo" worktree add --detach "$work/src" "$commit" >/dev/null
cd "$work/src"

cat > next.config.js <<CONFIG
module.exports = {
  reactStrictMode: true,
  trailingSlash: true,
  output: 'export',
  basePath: '$base',
  images: { unoptimized: true },
};
CONFIG

sed -i "s#src=\"/images/#src=\"$base/images/#" components/AboutCard.tsx components/Navbar.tsx
sed -i "s#href=\"/favicon.ico\"#href=\"$base/favicon.ico\"#" pages/_document.tsx
sed -i "s#^export const withLang = #const withLangPath = #" config/i18n.ts
echo "export const withLang = (path: string, lang: Lang): string => '$base' + withLangPath(path, lang);" >> config/i18n.ts
rm -rf pages/api

bun install >/dev/null
bun run build >/dev/null

rm -rf "$target"
cp -r out "$target"
cd "$target"
find . -mindepth 2 -name index.html ! -path './404/*' | while read -r page; do
  cp "$page" "${page%/index.html}.html"
done

echo "built $commit into $target"
