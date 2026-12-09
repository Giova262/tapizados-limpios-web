#!/usr/bin/env bash
# Genera los MP4 web y sus portadas a partir de los MOV originales de /assets (no se modifican).
# Requiere ffmpeg con libx264. Uso: bash tools/optimize-videos.sh
set -e
cd "$(dirname "$0")/.."
mkdir -p assets/video
# video1: SDR 60 fps -> 30 fps
ffmpeg -y -i assets/video1.MOV -vf "scale=720:-2,fps=30,format=yuv420p" \
  -c:v libx264 -profile:v high -level 4.0 -crf 29 -preset slow -movflags +faststart -c:a aac -b:a 80k -ac 2 assets/video/trabajo-1.mp4
# video2: HDR HLG 10 bits -> SDR BT.709 (tone mapping)
ffmpeg -y -i assets/video2.MOV -vf "zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,scale=720:-2,format=yuv420p" \
  -c:v libx264 -profile:v high -level 4.0 -crf 25 -preset slow -movflags +faststart -c:a aac -b:a 96k -ac 2 assets/video/trabajo-2.mp4
# portadas (segundo 4) en WebP
for i in 1 2; do ffmpeg -y -ss 4 -i assets/video/trabajo-$i.mp4 -frames:v 1 -c:v libwebp -quality 76 assets/img/video-$i-poster.webp; done
