#!/bin/bash

# Dashboard-Backend starten
sudo /usr/bin/systemctl start dashboard.service

# Warten, bis das Dashboard erreichbar ist
until curl -fsS http://localhost:8000/api/health >/dev/null 2>&1; do
    sleep 2
done

# Desktop-Umgebung setzen
export DISPLAY=:0
export WAYLAND_DISPLAY=wayland-0
export XDG_RUNTIME_DIR=/run/user/1000

# Chromium starten
chromium \
    --password-store=basic \
    --kiosk \
    --noerrdialogs \
    --disable-infobars \
    http://localhost:8000 \
    >/dev/null 2>&1 &
