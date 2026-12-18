# SoapKeys changelog

## Download link maintenance

The current application download is in/outputs/SoapKeys.zip.

After each verified SoapKeys application change:

1. Sync outputs/SoapKeys with the latest executable, UI assets, and runtime files.
2. Append a dated entry with outputs/SoapKeys/Add-SoapKeysChange.ps1 before packaging. Include behavior, build identity, verification, deployment state, and open work.
3. From the project root, run & .\Build-SoapKeysDownload.ps1 to rebuild the stable ZIP.
4. Compare the archived executable, UI, and changelog with the deployed files. Rebuild after changes to bundled files.
5. Keep the download filename and path stable.

Historical entries below retain the former Prism product name where relevant.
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
- Deployment — Created in/outputs/Prism.zip; packaging did not change the executable or firmware.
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

## 2026-12-18 05:57:05 UTC · Borderless UI and header branding

Added borderless-by-default launch, with F13 toggling the host between borderless and resizable windowed modes. The GMMK 2 Fn layer maps Backspace to F13 while base Backspace remains unchanged. Updated the Controls button to use the supplied transparent icon as a light-pink mask and documented Fn + Backspace in its help. Removed the Prism and RGB Lab header text, leaving three bars colored light pink (#F2AAC7), dark pink (#D64D88), and light purple (#C6A4F5), in that order. Mirrored UI changes in work/studioSrc/ui and outputs/Prism/ui.

- Evidence — Host compiled using the documented .NET Framework x64 command and was deployed; SHA-256 769C3D73FE6EE8E9CD72581000597180CB9A64C82E300C0E1C4DD80B78654355. Static inspection confirms the requested source changes, and working and deployed UI files match by SHA-256. No runtime UI or F13 verification was performed. QMK compilation is blocked at gccversion because bundled arm-none-eabi-gcc cannot load libwinpthread-1.dll, although that DLL exists under the bundled mingw64/bin; no firmware artifact was produced or flashed. The keyboard is unplugged.
- Deployment — Updated outputs/Prism/Prism.exe and its UI assets; the old Prism process was stopped for replacement and is not running. The stable Prism.zip has not been rebuilt yet. The physical Fn + Backspace shortcut is not available until updated keyboard firmware is built and installed.
- Next — Resolve the bundled ARM GCC DLL-loading issue if possible, compile and stage firmware, then rebuild and inspect the stable Prism.zip. Verify the F13 shortcut with the keyboard connected and updated firmware.

## 2026-12-18 05:58:55 UTC · Distribution

Refreshed the downloadable Prism bundle with the approved borderless toggle and UI updates while retaining the stable Prism.zip download name and location.

- Evidence — Build-PrismDownload.ps1 produced a 538,172-byte archive with 33 entries. Inspection confirmed Prism/Prism.exe, UI and controls-icon assets, Prism.ico, runtime DLLs, licenses, README and CHANGELOG are present. The embedded executable SHA-256 matches the deployed executable (769C3D73FE6EE8E9CD72581000597180CB9A64C82E300C0E1C4DD80B78654355); the embedded changelog includes the implementation entry; the Controls help mentions Fn + Backspace; colors.css contains #F2AAC7, #D64D88 and #C6A4F5. Archive SHA-256: DB901782DE5F893E8817078F224D2B8A9438087F4A33D007DB21464DB2CB0488. No runtime or hardware verification was performed.
- Deployment — Updated the stable download at in/outputs/Prism.zip (538,172 bytes). The packaged host and UI match the deployed build. No firmware was produced or flashed; the keyboard is unplugged.
- Next — Resolve the bundled ARM GCC libwinpthread-1.dll loading failure before building the keyboard firmware. Physical Fn + Backspace behavior remains unverified until the keyboard is connected with the updated firmware.

## 2026-12-18 20:59:19 UTC · Firmware build recovery

Resolved the QMK toolchain and staging failures reported above. Placed the bundled libwinpthread-1.dll beside the ARM GCC driver, cc1 and the target assembler. The successful build used workspace-local TEMP, TMP and TMPDIR and a relative BUILD_DIR to avoid dependency generation failures.

- Evidence — QMK 0.29.2 linked and produced work/stage/qmk-relative/gmmk_gmmk2_p65_ansi_studio.bin (61,180 bytes, SHA-256 ED456B5B70CD89FC975B3D4157D7323A9FAE1929A7500D85E9A0DF3DE3160810). See work/stage/qmk-relative-build.log. Reproduce from work/qmk in the bundled environment with make -r -R -f builddefs/build_keyboard.mk KEYBOARD=gmmk/gmmk2/p65/ansi KEYMAP=studio BUILD_DIR=../stage/qmk-relative COPY=: VERBOSE=1 COLOR=true SILENT=false.
- Deployment — Firmware is staged. No keyboard flash took place. The Windows app download contains the desktop app.
- Next — Verify physical Fn + Backspace after the intended keyboard is available and the staged firmware is installed.

## 2026-12-18 20:59:19 UTC · Window mode and release handoff

Moved the F13 shortcut into the local WebView page so it works while a Prism control has focus and suppresses key repeat. Added a Toggle window mode button in Controls so the setting is available with a standard keyboard or mouse. Kept borderless startup and the Fn + Backspace mapping for the updated firmware. Removed the header wordmark from the HTML and the old span styling so the approved swatches and Controls icon render at all widths.

- Evidence — The x64 .NET Framework compiler built Prism.exe with SHA-256 BC6B9AB55C8F314CCF75482EC07B9937CF9B3C69BDA58E06CCDA3FD5209FBC71. The runtime check used the staged app and installed WebView2. It confirmed borderless startup, a single toggle from slider-focused F13, no toggle on repeated F13 keydown, a second press returning to borderless, and both directions of the Controls button. The rendered header contained Controls as its only text and three swatches with the approved RGB values and order. Source and deployed app UI files were compared by SHA-256.
- Deployment — Deployed the verified executable and updated UI under outputs/Prism. The stable download remains in/outputs/Prism.zip. Its maintenance instructions now record the release before packaging and require comparing the bundled files with deployment.
- Next — Physical Fn + Backspace still needs verification on the keyboard with the staged firmware installed.

## 2026-12-18 21:06:53 UTC · Header Controls button

Removed the visible Controls text from the top right header button. The chosen icon remains, and the button retains its Controls accessible name and opens the same dialog.

- Evidence — Inspected the button markup and matched the working and deployed HTML SHA-256 (B21B14909D0EA15A0D5ED04677EB5730F743478D0968B5CC2892A22DE4F85764). Host SHA-256 BC6B9AB55C8F314CCF75482EC07B9937CF9B3C69BDA58E06CCDA3FD5209FBC71. Verification used source and archive inspection.
- Deployment — Updated work/studioSrc/ui/index.html and outputs/Prism/ui/index.html. The stable desktop app download is in/outputs/Prism.zip.
- Next — No follow-up for this UI change.

## 2026-12-18 22:17:13 UTC · Application rename

Renamed the desktop application and visible UI branding to SoapKeys. Renamed the host source, executable, icon, desktop shortcut, packaging script and download. The existing settings folder, local WebView origin, USB protocol and firmware identifiers remain in use for compatibility.

- Evidence — The x64 host compiled successfully with SHA-256 B183D2630734AA9BA074C43072E8E368B2E4275E13954C8F54D7A61AFD56D908. Working and deployed UI files were compared by SHA-256. The desktop shortcut target and icon were checked. The GitHub README rename was merged in PR #2.
- Deployment — The renamed app is in outputs/SoapKeys. The legacy Prism distribution is retained for existing downloads. The new download is in/outputs/SoapKeys.zip.
- Next — Physical keyboard behavior remains unverified.

## 2026-12-18 22:18:38 UTC · Host branding

Updated the USB connection and firmware update error messages to use SoapKeys.

- Evidence — Recompiled the x64 host. SHA-256 0C06E78474FCAFC39D3A9D2B898BAE62AE5EFA638E17EC35163EFDA6651FF360. Checked the source strings and deployed executable.
- Deployment — Updated outputs/SoapKeys/SoapKeys.exe and work/studioSrc/SoapKeys.cs.
- Next — None recorded.
