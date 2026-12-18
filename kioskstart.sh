#!/bin/bash

export DISPLAY=:0
export WAYLAND_DISPLAY=wayland-0
export XDG_RUNTIME_DIR=/run/user/1000

chromium \
    --password-store=basic \
    --kiosk \
    --noerrdialogs \
    --disable-infobars \
    http://localhost:8000 \
    >/dev/null 2>&1 &
