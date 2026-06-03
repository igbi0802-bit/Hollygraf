#!/usr/bin/env bash
set -euo pipefail

IP="$(ipconfig getifaddr en0 2>/dev/null || true)"
if [[ -z "${IP}" ]]; then
  IP="$(ipconfig getifaddr en1 2>/dev/null || true)"
fi

if [[ -z "${IP}" ]]; then
  echo "Wi-Fi IP not found (en0/en1). Connect Mac to Wi-Fi or run: npx expo start --tunnel"
  exit 1
fi

export REACT_NATIVE_PACKAGER_HOSTNAME="${IP}"

echo ""
echo "  Hollygraf — LAN dev server"
echo "  Phone URL (Expo Go → Enter URL): exp://${IP}:8081"
echo "  Same Wi-Fi as this Mac. Turn off VPN on Mac and phone."
echo ""

exec npx expo start --lan "$@"
