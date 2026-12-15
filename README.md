# Nostromo

<b>Give your agents a ship.</b><br>Nostromo is a redesign of [Herdr](https://herdr.dev) inspired by the ship computers of 1970s science fiction: green phosphor type, a small blinking screen, and a grill of lamps that shows what your agents are doing.

![Nostromo](preview.png)

## Highlights

- A redesign of Herdr: layout, themes, fonts, animations and sounds
- A block and a lamp grill at the top of the sidebar that follow the most urgent thing your agents are doing
- Square tabs and pane headers in mono capitals, with PROCESSING, NEEDS YOU and COMPLETE in each pane header
- A rising tone when an agent finishes and a stuttering alarm when one needs you, with a mute button
- Dark and light themes, plus a light theme with dark terminals, switched from the sidebar
- Built-in file explorer, search, git and a code editor
- Space keycaps with `⌃1`–`⌃9` shortcuts
- A sidebar that folds to a narrow rail with `⌘B`

## The block and the grill

| State | Grill | Block |
|---|---|---|
| **Standby** | A few lamps drift on and off | A slow blinking underscore |
| **Processing** | Clusters of lamps flicker | A blinking cursor |
| **Inquiry** | Rows strobe amber in turn | An amber pulse |
| **Complete** | Every lamp holds white (ink in light) | A steady block |

Standby means all agents are idle, Processing means an agent is working, Inquiry means an agent needs you, and Complete means an agent is done.

## Install

1. Copy `layouts/`, `mods/`, `themes/` and `sounds/` into `~/.config/herdr-app/`.
2. Merge the `layout:nostromo` section of `keys.json` into your own `keys.json`.
3. Add the fonts to `~/.config/herdr-app/fonts/`: IBM Plex Sans and IBM Plex Mono (the static TTFs from github.com/IBM/plex) and Doto (Google Fonts). Then set `"font": "IBM Plex Mono"` and `"ui_font": "IBM Plex Sans"` in `settings.json`.
4. To get the sounds, add `"sounds": { "enabled": true, "done": "sounds/nostromo-done.wav", "blocked": "sounds/nostromo-blocked.wav" }` to `settings.json`.
5. Restart Herdr and switch layouts with `ctrl-shift-l`.

To build it from scratch, give your agent [RECIPE.md](RECIPE.md).

The look is inspired by the ship computer in the 1979 film *Alien*. Nostromo is a fan project and is not affiliated with or endorsed by the film's owners. No art, text or sound from the film is used.

## License

Apache License 2.0, the same as Herdr. Some mods are changed copies of Herdr's built-in mods: see [NOTICE](NOTICE).
