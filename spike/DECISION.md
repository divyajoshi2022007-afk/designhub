# T03 decision note: editor library

**Owner:** Dev 2 (Rahi) · **Reviewer:** Dev 1 · **Date:** 10 December 2026

## Decision
Use **Fabric.js** (version 7) for the DesignHub editor.

## What we tested
The same 1080×1350 design in both libraries: add text and edit it, add an image,
export PNG, save as JSON, clear, load again. Automated run in Chromium.

| Check | Fabric.js | react-konva |
| --- | --- | --- |
| Edit text on the canvas | Built in (double-click) | We must build it with an HTML textarea |
| Image | Works | Works, but we write the image loading code |
| Resize / rotate handles | Built in | We attach a Transformer and save the changes |
| Export PNG at 1080×1350 | Pass | Pass (hide handles first) |
| Save and load gives the same picture | Pass | Pass |
| Fits React style | Weaker: the canvas keeps its own data | Better: React state holds the data |
| Test code size (lines) | 61 | 143 |
| Licence | MIT | MIT |

## Why Fabric.js
- Text editing is the heart of a poster editor (FR-E2-01), and Fabric has it built in.
- Less code for two beginners to write and fix.
- Save and load is built in, which FR-E5-01 depends on.
- The starter editor already uses Fabric, so no rewrite.

## What we give up
- Undo/redo (FR-E1-06) needs JSON snapshots, as planned in SRS section 10.3.
- We must keep React and the Fabric canvas in step ourselves.

## Not tested yet
Google Fonts, JPG and PDF export, large designs, tablets and touch.

The react-konva test code was removed after the decision.
