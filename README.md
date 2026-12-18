# SoapKeys RGB for GMMK 2 Compact ANSI

Run SoapKeys.exe from the extracted app folder. If you already have a SoapKeys desktop shortcut, you can also use it. Keep the app folder together. It uses the installed Microsoft Edge WebView2 runtime. No server or administrator access is needed. WebView2 stores your local per-effect settings under %LOCALAPPDATA%\PrismGMMK2.

Choose one of 12 SoapKeys effects or 18 CORE effects plus LED Off, then edit speed, brightness and palette. Apply changes live lighting. Save five writes the five numbered slots and activates slot 1. Read keyboard reloads the current settings after an Fn shortcut. Clicking a tile recalls its local settings. Heatmap and Digital Rain have their own colors. Demo typing and pause only affect the simulated view.

Choose Wave or Aurora and select Pink to see the eight-shade gradient. Solid uses the first pink. Heatmap and Digital Rain use fixed colors.

## Five onboard slots

Drag a tile onto a numbered slot. To store an edited preview, drag its selected tile or click Place preview and choose a slot. Drag between slots to swap their complete settings. Alternatively click Swap, then choose two slots. The same effect can occupy multiple slots with different colors, speeds and brightness levels.

Click a slot to preview it. Use Apply for temporary lighting. Undo reverses one slot edit and Revert discards all pending slot changes. Save five writes the strip to the keyboard. Slot 1 is the startup effect. Fn + Left / Right cycles your five with SoapKeys closed. Fn + S replaces the current physical slot with the live settings. Read keyboard refreshes the strip after using Fn. Revert clears any pending edits before reloading.

## Build

The GitHub distribution is prebuilt; it does not include the native host or firmware source. The build instructions below are for a separate source checkout. Use the Windows .NET Framework x64 compiler in the folder containing the distributed app DLLs, SoapKeys.cs and SoapKeys.ico.

    C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /platform:x64 /optimize+ /target:winexe /win32icon:SoapKeys.ico /out:SoapKeys.exe /r:Microsoft.Web.WebView2.Core.dll /r:Microsoft.Web.WebView2.WinForms.dll SoapKeys.cs

The UI files are in the ui directory beside SoapKeys.exe. Copy studio into keyboards/gmmk/gmmk2/p65/ansi/keymaps in QMK 0.29.2 commit c8a39b69a0cba8184c2f348f7326ce75610a67b3. Build with qmk compile -kb gmmk/gmmk2/p65/ansi -km studio. The original Studio firmware supports the 12 SoapKeys effects and six original palettes. CORE effects and custom colors require the expanded build. The app detects support before enabling Apply and Save.

## Protocol

USB 320F:5045 MI_01, usage FF62:0052. Each 32-byte report starts with PRSM, version 1, command (1 read, 2 apply, 3 save), transaction byte, effect 0–30, palette 0–7, brightness 0–96 in steps of 8 and speed 5–60 in 5% units. Bytes 12 and 13 carry little-endian RGB565 for Custom. Reply byte 14 equals 4 on five-slot firmware with Pink and byte 15 is the current zero-based slot. Commands 4 and 5 read and write five records in bytes 7–31. Each uses five bytes for packed effect and palette (low five bits and high three bits), brightness, speed, and little-endian RGB565. QMK stores 25 bytes plus CRC-8 in the user data block. Pad unused bytes with zeros. HIDAPI writes include a leading zero report ID. Reply byte 11 (zero-based) is 0 on success, 1 for invalid values or 2 for save cooldown. The app checks the echoed settings. Keep at least one second between saves.

## CORE collection

The GMMK 2 ANSI profile in the locally installed Glorious CORE 2.1.24.0 lists 18 effects and LED Off. These are independent SoapKeys interpretations. Timing, color curves and reactive patterns can differ from factory firmware. The CORE tab scrolls. Demo typing triggers reactive previews. In the color selector choose a swatch, use the color well, or enter a six-digit hex code. The keyboard rounds custom colors to RGB565.

Glorious Mode • Wave #1 • Wave #2 • Spiraling Wave • Acid Mode • Breathing · CORE • Normally On • Ripple Graff • Pass Without Trace • Fast Run Without Trace • Matrix 2 • Matrix 3 • Rainbow • Heartbeat Sensor • Digital Times • Kamehemeha • Pingpong • Surmount • LED Off




## Latte appearance

SoapKeys uses Catppuccin Latte colors with the Ink layout and pink Brightness and Speed sliders. The adapted components include segmented control selectors. See ui/ink/LICENSE and ui/ink/nunito-OFL.txt. Heatmap uses the Pink swatch as its slot marker only. The lighting algorithm remains unchanged.

