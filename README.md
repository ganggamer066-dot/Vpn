# Secure VPN

A React + TypeScript + Vite web application rewritten from the Android Secure VPN project, preserving its core features, theme, and business logic.

## Features

- **Authentication**: Email/mobile + password validation login and Continue with Google flow.
- **VPN Connection Dashboard**: Quick-connect toggle with connecting handshake state, live download/upload speeds, session data usage, and 5-second speed test simulation.
- **Live Telemetry & Map**: 60-second rolling latency chart and interactive world connection map powered by `d3-geo` and `world-atlas`.
- **Server Directory**: Searchable server list with country flags, ping indicators, real-time server load percentages, favorites, recent servers, and premium server gating.
- **ProtonVPN Plus Upgrade**: Plan selection (1 Month / 1 Year), UPI payment details, UTR verification flow, and premium activation.
- **Settings & Localization**: DNS resolver selection, system theme auto-switching, auto-reconnect, biometric lock (WebAuthn), smart proxy, kill switch, battery saver, launch at startup, Privacy Policy, FAQ accordion, and multi-language support (English, Español, Français, Deutsch).

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
