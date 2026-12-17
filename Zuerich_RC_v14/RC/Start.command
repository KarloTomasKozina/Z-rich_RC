#!/bin/sh
cd "$(dirname "$0")"
if [ "$(uname -m)" = arm64 ];then exec ./Start-Mac-ARM; else exec ./Start-Mac-Intel; fi
