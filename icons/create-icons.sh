#!/bin/bash
# Tworzymy placeholder ikony za pomocą ImageMagick (jeśli dostępny)
if command -v convert &> /dev/null; then
    convert -size 192x192 xc:#007380 -gravity center -pointsize 48 -fill white -annotate +0+0 "HACCP" icons/icon-192.png
    convert -size 512x512 xc:#007380 -gravity center -pointsize 128 -fill white -annotate +0+0 "HACCP" icons/icon-512.png
else
    echo "ImageMagick nie jest zainstalowany. Ikony należy dodać ręcznie."
fi
