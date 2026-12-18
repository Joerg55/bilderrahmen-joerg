#!/bin/bash

# Chromium beenden
pkill -TERM -f "chromium.*--kiosk"

# Uvicorn-Dienst stoppen
sudo systemctl stop dashboard.service

# Chromium-Cache löschen
sleep 2
rm -rf /home/pi/.cache/chromium
