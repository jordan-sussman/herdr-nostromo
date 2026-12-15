# Nostromo

A redesign of Herdr inspired by the ship computer in *Alien*, with green phosphor type, square tabs in mono capitals, and a small screen (the block) and a grill of lights that show what your agents are doing. It introduces a new look, animations, optional sound effects, and themes, with a file explorer, search, git, and a code editor built in.

![Nostromo](preview.png)

## What you see

Left to right: a 268 px sidebar, then the work area (a 46 px tab row over the sheet), with 8 px of chrome around the sheet.

**Sidebar** (surface color, rounded 11 px on the right):

- **Top row, 46 px.** On macOS, the window buttons sit at the left, **HERDR** sits centered in Doto Bold at 20 px, and the fold button is at the right. In full screen or on other systems, a search field takes the row.
- **Signal row, 48 px.** On the left is the block: a 26 px square with 4 px corners, a dark screen in both themes, and a cursor inside. Next to it is the grill: 6 rows of 4 px holes with 3 px gaps, in the border color, filling the row with whole holes only. Each hole has a lit disc on top whose opacity moves.
- **SPACES**, a 10.5 px IBM Plex Mono semibold label with a + button. Each space is a row with 4 px corners: a color mark, the name, the git branch, and a keycap with its shortcut (⌃1, ⌃2…). The keycap has two layers with 4 px and 3 px corners: the border color behind and the raised color on top, in Plex Mono 10 px. The active row gets the selected background and nothing else.
- **AGENTS**, with a count and a sort button. Sorted by status, the agents group under NEEDS YOU, WORKING, DONE and IDLE in 10.5 px Plex Mono capitals, each in its status color (idle folds away).
- **Foot, 32 px**, behind a hairline: the machine picker on the left, and sound, theme and settings buttons on the right.

**Tab row, 46 px:** tabs are 26 px slots with 4 px corners, in Plex Mono 11.5 px capitals. The active tab is filled with the accent green and leads with a blinking cursor. A working tab leads with a green cursor, and the others with a 6 px square in their status color. Files / Search / Git sit at the right as a segmented control with 3 px and 5 px corners, labels in Plex Mono capitals.

**Sheet:** panes with 6 px corners. Each pane has a 32 px header with a bold two-digit channel number (`01`, `02`…), the program and the folder in Plex Mono capitals. On the right, the header names the pane's state: `▮ PROCESSING` in green, `■ NEEDS YOU` in amber with a pulse, or `■ COMPLETE`. The focused pane's number uses the working green (light) or the accent (dark).

**No space open:** the sheet shows `AWAITING INSTRUCTION` with a blinking cursor over "No space open".

**Type:** IBM Plex Sans for the UI, IBM Plex Mono for terminals, labels and the editor, and Doto for HERDR.

**Themes:**

| | Dark (`nostromo-dark`) | Light (`nostromo-light`) |
|---|---|---|
| Chrome | `#020403` | `#dad8d0` |
| Surface | `#07100b` | `#ebe9e3` |
| Border | `#17301f` | `#cdc9be` |
| Text | `#c6f2d3` | `#141714` |
| Dim | `#6c9f7f` | `#585c54` |
| Accent | `#3dff8f` | `#19b85a` |
| Working | `#3dff8f` | `#0f7a3e` |
| Needs you | `#ffb000` | `#a85200` |
| Done | `#e8fff0` | `#141714` |

`nostromo-light-ink` is the light theme with dark terminals.

## How it behaves

The block and the grill follow the most urgent state across every agent: needs you, then working, then done, then idle.

| State | Grill | Block |
|---|---|---|
| **Standby** (all idle) | About 14% of the holes drift between off and 75%, each on its own 3.5 s to 7 s period | An 8 × 2 underscore, blinking |
| **Processing** (working) | About 55% of the holes flicker in 3 × 2 clusters, each cluster on its own 0.5 s to 1.4 s period | An 8 × 12 cursor, blinking |
| **Inquiry** (needs you) | Every hole pulses amber, odd rows in the opposite phase to even rows, every 0.9 s | An amber 8 × 12 block, pulsing |
| **Complete** (done) | Every hole holds the done color | A steady 8 × 12 block |

- **Blinking:** a cursor is an opacity loop from 4 to −3, linear, every 1060 ms. Opacity clamps to 0–1, so the swing reads as a hard on and off with a short fade.
- **The agent list:** a working agent shows a 7 × 11 blinking cursor. Needs you is a pulsing 7 px amber square with NEEDS YOU beside it in full rows. Done is a 7 px square. Idle is a 7 px square outline.
- **Sounds:** Herdr plays `sounds/nostromo-done.wav` when an agent finishes and `sounds/nostromo-blocked.wav` when one needs you, as `settings.json` names them. On macOS Herdr plays sounds with `afplay`, so WAV works even though the docs say MP3. When you watched an agent finish, Herdr stays silent, so the sidebar plays the done sound itself. The sound button mutes both.
- **The fold button** (or ⌘B) folds the sidebar to a 76 px rail with the block, a 3-row grill, and the space and agent cells.
- **Theme button** opens a small popup: light, dark, or match the system, and dark or matching terminals for the light theme.
- **⌘/** opens the keyboard shortcuts.
- **Files and Search** open a file in an editor pane next to the terminal. **Git** follows the focused pane's folder.

## Built from

- `layouts/nostromo.json`: a root row of `sidebar` (column: `sidebar-top` 46 px → `nostromo-side {part: "top"}`; `sidebar-lists` with `spaces` and `agents` blocks → `nostromo-side {part: "spaces" | "agents"}`; `sidebar-footer` 32 px → `nostromo-side {part: "foot"}`) and `work` (column: `tabs` 46 px → `nostromo-tabs`; `work-body` row with 8 px margins around `sheet`). `sheet` is a row of `main-stack` (the `main` tab block with `nostromo-pane` headers, and `empty` holding `nostromo-empty`) and `panel` (a stack of `nostromo-files`, `nostromo-search` and `nostromo-changes`). Every sheet, pane and panel corner is 6 px. The `theme` entry names `nostromo-light` and `nostromo-dark`.
- Mods: `nostromo-side` (sidebar: `main.js` holds the block and the grill, plus `spaces.js`, `agents.js`, `menus.js` and `sidebar.js`), `nostromo-tabs`, `nostromo-pane`, `nostromo-files`, `nostromo-search`, `nostromo-changes`, `nostromo-editor`, `nostromo-empty`, `nostromo-help` and `nostromo-theme`. They are clones of the shipped `sheet-*`, `files`, `changes` and `help` mods, version 0.1.19.
- Motion: `loop("opacity", …)` only. Loops share one clock and take no delay, so the grill gets its texture from different periods (standby and processing) and opposite phases (inquiry).
- `themes/nostromo-dark.json`, `nostromo-light.json` and `nostromo-light-ink.json`. `keys.json`: a `layout:nostromo` section mapping `cmd-/` to `mod.open:nostromo-help` and `ctrl-1`…`ctrl-9` to the spaces.
- `sounds/nostromo-blocked.wav` (1.15 s): two flat pulse waves (30% duty), 440 Hz then 370 Hz, each 0.3 s, ring-modulated by a square at 147 Hz and 123 Hz, with a rounded stutter that dips to 30% ten times a second, over a faint 60 Hz hum. `sounds/nostromo-done.wav` (1.05 s) is its sibling: a 0.16 s stuttered tone at 370 Hz rising to a steady 0.26 s tone at 494 Hz, a little quieter. Each tone fades in over 12 ms and out over 40 ms. Both are mono 44.1 kHz WAV at about half the loudness of a typical alert, aged with a two-pole low-pass near 1.2 kHz, light hiss, coarse sample steps, and echoes at 60 ms (30%) and 170 ms (18%) for a hollow room.
- Fonts (not included, all free): IBM Plex Sans and IBM Plex Mono from github.com/IBM/plex (the **static** TTFs), and Doto from Google Fonts.

## Watch out

- Fonts load only when Herdr starts: restart after adding them.
- Theme objects have no light or dark flag. The block decides its screen color from the canvas color's brightness.
- The grill counts whole holes from its measured width, `on_size_change` ÷ zoom.
- A grill hole that never lights has no top disc, so standby and processing draw fewer elements than inquiry and complete.
- On Linux, Herdr may fall back to `mpg123`, which plays only MP3. `paplay`, `ffplay` and `mpv` play WAV.
- Editing `keys.json` stops Herdr from adding new default shortcuts on upgrade. Merge only the `layout:nostromo` section.

## Done when

- `herdr-app check` passes for every `nostromo-*` mod, and switching to the `nostromo` layout shows it with no errors in `herdr-app status`.
- The grill fills the signal row with whole holes and changes as agents change state: drifting, flickering, strobing amber, then steady.
- A working agent shows a blinking cursor in its row, its tab and its pane header, and the header reads PROCESSING.
- Folding the sidebar gives the rail with the block and a small grill.
- Switching between light and dark recolors the block, the grill, the tabs and the editor.
