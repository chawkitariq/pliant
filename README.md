# Pliant

A graphic style for any website or app: giant titles on dark brown, and figures folded out of a yellow wooden rule. Graphic, warm, a little playful, and dense when the work needs it. *Pliant* is French for folding.

![Pliant at a glance: a website with a giant title and a star folded out of a yellow rule, a phone app, a table, folded figures, buttons, fields and the palette](docs/preview.png)

The look comes from a folding rule. The subject does not have to: a cinema, a bookshop, a festival, a portfolio or a back office all work. `index.html` shows every part, and two full pages show the range:

| Example | Kind of page |
|---|---|
| [`examples/cinema.html`](examples/cinema.html) | A showcase site, with nothing to measure |
| [`examples/cellar.html`](examples/cellar.html) | A dense daily tool, with the optional measuring rule |

## Use it

```html
<link rel="stylesheet" href="pliant.css">
<script src="fold.js" defer></script> <!-- draws the folded figures -->
```

Copy both files into your project. The theme follows the device, or is forced with `data-theme="light"` or `"dark"` on `<html>`. The font, Sofia Sans Semi Condensed, loads from Google Fonts; host it yourself if the site must not load anything from outside.

| File | Role |
|---|---|
| `pliant.css` | Single source of colours, font, shapes and components |
| `fold.js` | Draws any figure as a folded rule |
| `rule.js` | Only for the large measuring rule |
| `scripts/check.mjs` | Contrasts, and colours outside the palette |
| `docs/preview.html` | Source of the image above |

## What makes the style

- **Folded yellow** (`.fold`, `.hinge`): the signature. It draws, and it carries choices.
- **Brown band** (`.band`): the top of the page and the footer, with the giant title.
- **Hinges and rivets** (`.hinge`, `.panels`): neighbours hang a little higher or lower, joined by a rivet.
- **Pale green and white sheets** for everything you read.
- **Blue and red stay small**: a date, an error, a word.

## Draw

Give points, get a figure. It can be your subject, your logo or an icon:

```html
<svg class="fold" viewBox="0 0 300 220" role="img" aria-label="House"
     data-points="70,195 70,105 150,35 230,105 230,195 70,195"></svg>
```

- Repeat the first point to close a figure. Separate two rules with `;`.
- `data-width` sets the thickness: 18 to 26 for a 300-wide figure. `data-plain` hides the ticks at small sizes.
- Keep to a dozen branches at most, each longer than twice its thickness.
- Place figures on brown: `.band` or `.poster`.
- After adding figures with a script, call `fold(container)`.

## Compose a page

- **First screen**: one giant title (`.display`), two lines of text, one large folded figure.
- **One hinge per page** for its main choice: days, steps, chapters, tabs.
- **Panels** for two to four ideas side by side, `.lines` for prices or a programme.
- **For a dense tool**: `.queue`, `.table` and `.sheet` sit side by side in `.work`. `.work.open` shows the sheet, and cells marked `less` step aside.
- **Density comes from alignment**: thin rules, figures on the right, no shadow.

## Optional: when there is something to measure

A page that holds quantities (days, kilos, pages) can turn them into lengths. Any other page does without this part.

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

## Avoid

- Bringing the workshop along: no wood grain, screws, tools or measuring words unless that is your subject.
- Several giant titles, or a folded figure in every block.
- Curves faked with many tiny branches: choose a simpler figure.
- Gradients, blur, soft shadows.

## Before you ship

- [ ] `node scripts/check.mjs` exits with 0.
- [ ] Seen in light and dark, on desktop and at 390 px wide, with no overflow.
- [ ] The first screen has its giant title and its figure, and the figure is about your subject.

## Licence

[MIT](LICENSE): use, modify and sell anything, as long as the copyright notice and the licence stay with the files you copy. Keep `LICENSE` next to them.

The Sofia Sans font is not included. It comes from Google Fonts and keeps its own licence.
