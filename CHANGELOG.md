# Prism changelog

## Download link maintenance

The current application download is `outputs/Prism.zip`.

After each verified Prism application change:

1. Sync `outputs/Prism` with the latest deployed executable, UI assets, and required runtime files.
2. From the project root, run `& .\Build-PrismDownload.ps1`. It rebuilds and overwrites the stable ZIP at the download path above.
3. Inspect the archive for `Prism/Prism.exe`, `Prism/ui/index.html`, UI assets, runtime DLLs, README, licenses, and changelog.
4. Keep the same filename and path so the download link remains valid. Update the link only if its filename or path changes.
5. After each verified release, append a dated entry with `outputs/Prism/Add-PrismChange.ps1`, including behavior, evidence, deployment state, and open work.


## 2026-12-17 · Deployment baseline

Prism RGB runs as a Windows x64 .NET Framework WinForms/WebView2 app. Its executable is outputs/Prism/Prism.exe. The local web app in outputs/Prism/ui is loaded directly by the executable. The Windows desktop shortcut points to this directory. The native host source is work/studioSrc/Prism.cs. Runtime libraries and their licenses sit beside the executable.

The most recent verified keyboard deployment targets the wired GMMK 2 Compact 65% ANSI, USB 320F:5045. Its 61,180-byte firmware readback (work/pink-readback.bin) has SHA-256 D37E86064549EBF9796C3701BF9DBC0DB3805B189BCA9B82515AAE9F381919A7. Host executable SHA-256 at this baseline is 458953A91E8D29B9E1E3220F8E2E6A6BD2D336DD30969A89A47C5925C03E2941.

The QMK 0.29.2 keymap lives under work/qmk/keyboards/gmmk/gmmk2/p65/ansi/keymaps/studio. Its settings interface uses HID usage FF62:0052, 32-byte PRSM reports and capability 4. See README.md for wire fields. slots.inc stores five effect configurations with a CRC. Slot 1 starts at power-up. Fn + arrows (Left or Right) cycle saved slots. slots.js handles drag and drop, usb.js coordinates saves/readback and Prism.cs implements HID transport. Query the device for current settings because the user can change them independently.

### Release history

| Change | Delivered behavior and evidence |
| --- | --- |
| Original Prism | Twelve effects with Fn control. User confirmed typing, switching and red Fn overlay. |
| Desktop settings | Windows simulator added live Apply, Save and USB readback. |
| CORE collection | Eighteen independently rendered CORE effects and LED Off joined the twelve original effects. Custom RGB565 colors supported. |
| Five onboard slots | Drag to replace or swap. Firmware readback and all five stored records verified. |
| Pink | Eight-stop gradient added. Wave with Pink verified over USB. Five prior records matched afterward. The pre-Pink 128 KiB backup is outputs/GMMK2-before-pink-128KiB.bin. |
| Ink UI | Console-style Ink and Classic themes shipped. Heatmap's slot stripe follows the Pink swatch. Simulated USB tests verified stripe equality and the original Heatmap parameters. |
| Latte sample | Standalone UI under outputs/Latte-preview. Its sample.js supplies an in-memory keyboard bridge. The installed app uses outputs/Prism/ui. |

### Reproduction and recovery

Use outputs/Prism-Pink-source.zip for the deployed firmware source and outputs/Prism/ui for current UI work. work/studioSrc contains local Windows preview and diagnostic utilities. See outputs/Prism-controls.md for installation records, backup extents and factory recovery references. Preserve backups and confirm the intended board, firmware hash and image readback before documenting a future firmware deployment. Factory recovery has not been physically tested in this project.

### Open work at baseline

Latte is a design sample. Record any future decision to integrate it with the installed theme selector. Continue the log below with dated changes.

## 2026-12-18 02:53:12 UTC · Latte preview

Completed the standalone Latte sample for the Ink layout.

- Evidence — Parent verified the sampleKeyboard mock render and captured outputs/Prism-Latte.png.
- Deployment — Open outputs/Latte-preview/index.html. The installed app offers Ink and Classic.
- Next — None recorded

## 2026-12-18 02:54:52 UTC · Latte preview

Set the Brightness and Speed fills and thumb outlines to Latte Pink (#EA76CB). Both value readouts use Latte Text for contrast.

- Evidence — Rendered the preview in Edge and visually verified both sliders in outputs/Prism-Latte.png.
- Deployment — Standalone Latte preview.
- Next — None recorded

## 2026-12-18 02:56:17 UTC · Latte preview

Removed the red and blue bars alongside the keyboard preview.

- Evidence — Rendered in Edge and visually confirmed both bars are gone in outputs/Prism-Latte.png.
- Deployment — Standalone Latte preview.
- Next — None recorded

## 2026-12-18 03:22:43 UTC · UI

Removed the bottom-right demo-typing hint for Ripple, Heatmap, Ripple Graff, Pass Without Trace and Fast Run Without Trace.

- Evidence — Hard-refreshed the running Prism app and confirmed the accessibility tree no longer contains the hint; no test suite run.
- Deployment — Updated deployed outputs/Prism/ui/ui.js and working copy work/studioSrc/ui/ui.js in place. Executable and firmware unchanged.
- Next — None recorded

## 2026-12-18 03:29:04 UTC · Distribution

Added a stable downloadable Prism application bundle and repeatable packaging workflow.

- Evidence — Build-PrismDownload.ps1 generated the archive; inspection confirmed Prism/Prism.exe, Prism/ui/index.html and the supporting runtime files are present.
- Deployment — Created outputs/Prism.zip; packaging did not change the executable or firmware.
- Next — For the update procedure, follow Download link maintenance at the top of this changelog.

## 2026-12-18 03:43:15 UTC · UI

Hid the visible Toxic green swatch in outputs/Prism/ui/colors.js and work/studioSrc/ui/colors.js while retaining its internal palette entry and USB index 4 so saved presets remain stable.

- Evidence — Confirmed deployed and working colors.js match; static inspection confirms no visible group is created for Toxic green and index 4 remains reserved. No tests or live UI verification.
- Deployment — Updated deployed and working UI files in place; firmware and executable unchanged.
- Next — None recorded

## 2026-12-18 03:54:27 UTC · Desktop shortcut and icon

Added a transparent multi-size Prism.ico to outputs/Prism and work/studioSrc, and created the OneDrive Desktop Prism.lnk targeting the deployed Prism.exe with IconLocation set to outputs/Prism/Prism.ico,0. Corrected the shortcut target to the real deployed executable.

- Evidence — Verified the shortcut target exists and its IconLocation; inspected the icon file as 32x32 with alpha 0 at its corner. Desktop screenshot inspection was stopped with Escape, so visual verification of the shortcut appearance is incomplete.
- Deployment — Icon file and shortcut deployed. Build-PrismDownload.ps1 includes the icon. No firmware or executable changes; ZIP was not regenerated.
- Next — Visually inspect the shortcut on the desktop when Computer Use is available.
