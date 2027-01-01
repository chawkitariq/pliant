# Pliant

A graphic style for dense tools, opened every day to get work done. A folding rule on dark plywood shows the whole at a glance; below it, a queue, a table and a detail sheet sit side by side. *Pliant* is French for folding, as in a folding rule.

[![Example website made with Pliant: a cheese cellar log, with a folding rule in a dark brown header above a list of cheeses to turn and a table of their ages](docs/preview.png)](examples/cellar.html)

Open `index.html` to see everything, and `examples/cellar.html` for a complete tool.

## Use it

```html
<link rel="stylesheet" href="pliant.css">
<script src="rule.js" defer></script> <!-- only for the large rule -->
```

Copy both files into your project. The theme follows the device, or is forced with `data-theme="light"` or `"dark"` on `<html>`. The font, Sofia Sans Semi Condensed, loads from Google Fonts; host it yourself if the site must not load anything from outside.

| File | Role |
|---|---|
| `pliant.css` | Single source of colours, font, shapes and components |
| `rule.js` | Draws the large rule, whose branches are filters |
| `scripts/check.mjs` | Contrasts, and colours outside the palette |

## Four colours, four jobs

- **Yellow is the measured quantity**, and nothing else, the logo aside.
- **Brown is the structure**: the band, and whatever is chosen.
- **Blue is a date ahead**: planned, promised, due.
- **Red counts the tens**, and says that a promise was broken. Never decoration.

## The rule

```html
<div class="rule" data-max="200" data-branches="10" data-unit="kg" data-none="empty"
     data-values='[{"at":12,"size":40},{"at":109,"size":60,"off":true}]'></div>
```

`at` is the position, `size` the height of the mark and the amount added to its branch, `off` draws a hollow mark. Each branch is a button: the element fires a `rule` event with `{from, to}` in `event.detail`, or `null` when the branch is released. On a phone the rule folds in two, so keep an even number of branches.

On one line, the track needs no script. Black cuts are actions already taken, the blue one is a date:

```html
<span class="track" style="--v:142;--max:200"><i style="--at:24"></i><i class="date" style="--at:180"></i></span>
```

Add `paused` for something on hold. Always write the number in the next column: short lengths are hard to compare. A `.legend` explains the marks.

## Compose a page

- **One giant figure**, in the band, next to the rule. Everything below stays at reading size.
- **Queue, list, sheet**: what to do now, everything, and one item. `.work` holds the first two, `.work.open` adds the sheet. Cells marked `less` then step aside.
- **The queue gives its reason**: each line says why it is there, and the order is the order to work in.
- **Density comes from alignment**: 36 px rows, thin rules, figures on the right. No cards, no shadow.
- **Small radii** (3 px), except the branches of the rule (5 px).

## Avoid

- Yellow for a button, a highlight or a warning.
- Several giant figures: one is enough.
- Wood grain, screws, tool icons: the rule is the only object.
- A page with little to read: the style needs rows to measure.

## Before you ship

- [ ] `node scripts/check.mjs` exits with 0.
- [ ] Seen in light and dark, on desktop and at 390 px wide, with no overflow.
- [ ] Every yellow length has its number, and the scale is the same everywhere.

## Licence

[MIT No Attribution](LICENSE) (MIT-0): use, modify and sell anything, no credit required.

The Sofia Sans font is not included. It comes from Google Fonts and keeps its own licence.
