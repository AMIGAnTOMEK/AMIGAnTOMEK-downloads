# Android Auto Installer — user guide

**Stable version 2.3 (Build 19)** · Android 11 or later.

Download [Installer-AA.apk](https://github.com/AMIGAnTOMEK/AMIGAnTOMEK-downloads/releases/download/installer-aa-v2.3-19/Installer-AA.apk) or visit the [Download Center](https://amigantomek.github.io/AMIGAnTOMEK-downloads/).

## First pairing
1. Connect the phone to Wi-Fi.
2. In Android settings, open About phone → Build number, tap seven times and confirm your screen lock if requested.
3. In Installer AA choose Pairing → First pairing. The eight-step guide explains setup and opens Android settings.
4. Enable wireless debugging in developer options; use split screen with Installer AA.
5. Choose Pair device with pairing code in wireless debugging. Keep the dialog open.
6. Enter your own phone’s current IPv4 address, pairing port and six-digit code. Tap Pair ADB. The pairing port differs from the connection port.
7. Run the ADB connection test in the guide. Automatic mode is recommended; manual options remain available if needed.
8. Finish the guide after a successful test. Subsequent use normally does not require pairing again.

Settings names and locations vary by manufacturer. The Pairing tab also provides wireless debugging, ADB test, ADB connect and manual modes. ADB sessions close after each operation.

## Installation
In the Install tab, select a single trusted APK (up to 300 MiB) or share one from another app. Review its name, package and version and confirm the Android installation dialog. Check app source displays the installed package's source metadata. Split APKS/XAPK packages are not supported. Android Auto visibility is not guaranteed. Use while parked. Disable wireless debugging when finished.

## Updates
Choose Check for updates in the Options tab. Automatic checking is enabled by default (at most once a day after a successful check) and can be disabled. A newer stable release opens the Download Center; the user downloads and confirms installation. Do not uninstall the previous version before upgrading if you want to retain settings and pairing.

## Privacy and diagnostics
The TXT report available in Options is saved locally to a user-selected location. It excludes pairing codes, keys, IP addresses and the installed-app list; it is not uploaded automatically. The wireless debugging indicator depends on Android; use the ADB test to verify the connection.

Author: Tomasz “AMIGAnTOMEK” Ciesielski · [BuyCoffee](https://buycoffee.to/amigantomek)
