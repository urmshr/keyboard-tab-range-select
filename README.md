# Keyboard Tab Range Select

Select a contiguous range of Chrome tabs with keyboard shortcuts, and copy the URLs of the selected tabs. Uses Chrome's standard tab highlighting, so the selection works with vertical tabs, drag-and-drop, "Move tabs to new window", and so on.

## Install

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this directory.

## Usage

| Command                              | macOS | Windows / Linux |
| ------------------------------------ | ----- | --------------- |
| Extend selection to the previous tab | `⌃⌘,` | `Ctrl+Shift+,`  |
| Extend selection to the next tab     | `⌃⌘.` | `Ctrl+Shift+.`  |
| Copy the URLs of the selected tabs   | `⌃⌘U` | `Alt+Shift+C`   |

The first press anchors the selection at the active tab. Activating another tab, or moving, closing, attaching or detaching tabs, resets the anchor.

URLs are copied one per line, in tab order. Tabs selected with `⌘`/`Shift`+click count too. With only one tab selected, the copy command does nothing.

Change shortcuts at `chrome://extensions/shortcuts`.

## Using with a mouse (optional)

The shortcuts are meant to be fired by a remapping tool rather than typed. The example below uses [Karabiner-Elements](https://karabiner-elements.pqrs.org/) on macOS with an ELECOM IST PRO trackball whose two custom buttons send `Ctrl+Shift+Tab` / `Ctrl+Tab` from onboard memory (so plain tab switching still works on machines without Karabiner).

| Input                         | Result                                      |
| ----------------------------- | ------------------------------------------- |
| Up / down button              | Previous / next tab (unchanged)             |
| Left Shift + up / down button | Extend selection to the previous / next tab |

Setup:

1. **Devices** — turn on _Modify events_ for the trackball **and for every keyboard you press Shift on** (e.g. the built-in keyboard and any external keyboard or receiver). Karabiner cannot see modifiers from devices it does not modify.
2. **Simple Modifications** — for the trackball only, map `left_shift → right_shift`. This lets the rule tell the button's own Shift apart from the Shift you hold on the keyboard.
3. **Complex Modifications** — copy [`examples/karabiner/elecom-ist-pro.json`](examples/karabiner/elecom-ist-pro.json) to `~/.config/karabiner/assets/complex_modifications/` and enable the rule. Replace `vendor_id` / `product_id` with your device's values from Karabiner-EventViewer → Devices (they differ between Bluetooth and the USB receiver).

The same idea works for any mouse that can send keystrokes: have Karabiner (or BetterTouchTool, Hammerspoon, etc.) emit `⌃⌘,` / `⌃⌘.` when a button is pressed with a modifier held.

## Copying URLs with ⌘C (optional)

Binding `⌘C` directly to the extension would break regular copying. Instead, copy [`examples/karabiner/copy-tab-urls.json`](examples/karabiner/copy-tab-urls.json) to `~/.config/karabiner/assets/complex_modifications/` and enable the rule. In Chrome, `⌘C` then sends `⌘C` followed by `⌃⌘U`: with one tab selected you get a regular copy, with several you get their URLs.

While several tabs are selected, the URLs replace any text you copy from the page. Clipboard history apps may record both.

## License

MIT. See [LICENSE](LICENSE).

Provided "as is" without warranty. Not affiliated with Google, Chrome, ELECOM, or Karabiner-Elements.
