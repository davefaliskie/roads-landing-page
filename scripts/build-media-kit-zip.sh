#!/bin/zsh
# Rebuilds public/media-kit/roads-audio-media-kit.zip, the "Download all assets"
# file on /media-kit. Run it after changing any cover, screenshot, logo or the headshot.
set -e
cd "$(dirname "$0")/../public"
TMP=$(mktemp -d)
KIT="$TMP/roads-audio-media-kit"
mkdir -p "$KIT"
cp -R media-kit/covers media-kit/logos "$KIT/"
cp -R media-kit/framed "$KIT/screenshots"
[ -f media-kit/dave-faliskie-headshot.jpeg ] && cp media-kit/dave-faliskie-headshot.jpeg "$KIT/"
rm -f media-kit/roads-audio-media-kit.zip
(cd "$TMP" && zip -rqX - roads-audio-media-kit -x '*.DS_Store') > media-kit/roads-audio-media-kit.zip
rm -rf "$TMP"
ls -lh media-kit/roads-audio-media-kit.zip
