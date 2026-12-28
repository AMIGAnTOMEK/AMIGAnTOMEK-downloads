# AMIGAnTOMEK Download Center

[Download Center](https://amigantomek.github.io/AMIGAnTOMEK-downloads/) · [BuyCoffee](https://buycoffee.to/amigantomek)

## Android Auto Installer

**Stable 2.3 (Build 17)** · Android 11+ for wireless ADB · 10 languages.

- [Download Installer-AA.apk](https://github.com/AMIGAnTOMEK/AMIGAnTOMEK-downloads/releases/download/installer-aa-v2.3-17/Installer-AA.apk)
- [Instrukcja po polsku](docs/installer-aa/PL.md)
- [English user guide](docs/installer-aa/EN.md)
- [Release history](https://github.com/AMIGAnTOMEK/AMIGAnTOMEK-downloads/releases)

SHA-256 of build 17: `1cb5422a5647ad9c670c967f5ca5737dd94dc1e01ff50c83c25ff9cf77ef38af`.

## AMIGAnRADIO

- [Android APK](https://github.com/AMIGAnTOMEK/AMIGAnRADIO-downloads/releases/latest/download/AMIGAnRADIO-latest.apk)
- [PWA](https://amigantomek.github.io/AMIGAnRADIO-PWA/)

Existing radio distribution and update URLs remain unchanged.

## DPF Insight (formerly AMIGAnDPF)

DPF monitoring for supported diesel ECUs and community diagnostic testing for other vehicles. Public version 0.5.0 (build 31) is available.

- [Tester guide and report form / Instrukcja i formularz](https://amigantomek.github.io/AMIGAnTOMEK-downloads/tester.html)
- [Build 31 APK](https://github.com/AMIGAnTOMEK/AMIGAnTOMEK-downloads/releases/download/amigandpf-v0.5.0-31/AMIGAnDPF.apk)

Public release contract: `amigandpf-vVERSION-BUILD` with asset `AMIGAnDPF.apk`, where BUILD is the APK versionCode. Only explicitly approved, non-draft, non-prerelease releases appear in the Download Center. Preserve the existing package and signing certificate. The private development repository is not a public download source.

## AqLogbook

Advanced Android dive logbook with Aqualung i330R Bluetooth support, interactive profiles, statistics, maps, equipment catalog and multimedia.

- Import: Subsurface (SSRF/XML), UDDF, UDCF.
- Export: Subsurface (SSRF/XML), UDDF, CSV, PDF.
- Backups: ZIP archives with data restoration.
- Sharing: graphical dive cards in PNG format.

Public release contract: `aqlogbook-vVERSION-BUILD`, asset `AqLogbook.apk`, BUILD matching APK versionCode (starting at 11). Only approved non-draft, non-prerelease releases with the expected asset appear in the Download Center. Preserve the package ID and signing certificate. First planned release: 0.1.10 (build 11), after device testing. No APK published yet.

## Distribution

This repository hosts approved public downloads and user documentation, not private app sources. Installer releases use `installer-aa-vVERSION-BUILD` and the asset `Installer-AA.apk`, with BUILD matching the APK versionCode. Stable releases only; draft and prerelease builds are ignored by the updater. Preserve the existing package and signing certificate. Do not upload unapproved APKs, credentials or private sources.

The website selects one of ten browser languages with English fallback. Release metadata and per-asset download counts are fetched when available.
