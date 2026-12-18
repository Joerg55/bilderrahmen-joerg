#!/bin/bash

pkill -TERM -f "chromium.*--kiosk"

sleep 2

rm -rf /home/pi/.cache/chromium
