# Noxide Mobile (Android)

A lightweight **Noxium/Noxide mobile editor** for Android.

- Edit `.nox` code on your phone
- Save locally on device
- Copy/share snippets easily
- Noxium-themed UI

> This is the mobile editor companion. For full run/check/LSP/terminal, use Noxide desktop with the `noxium` toolchain.

## One-click download (APK)

1. Open the **Actions** tab in this GitHub repo.
2. Open the latest **Android** workflow run.
3. Download the **noxide-mobile-debug-apk** artifact.

## Build locally

```bash
gradle assembleDebug
```

(Requires Android SDK + Java 17.)

## Project

- Android: Kotlin + WebView
- Editor: local HTML/CSS/JS assets
