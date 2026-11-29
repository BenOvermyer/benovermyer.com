# Seasonal effects

Fun, date-driven effects that switch themselves on and off through the year.
The runtime lives in `static/js/seasonal/` and is loaded on every page from
`templates/base.html`:

```html
<script type="module" src="{{ get_url(path='js/seasonal/index.js') | safe }}"></script>
```

`index.js` holds the list of effects. Each one declares a date window and a
module that applies it. On load, the runtime works out today's date (month and
day) and runs every effect whose window contains it. Effects that aren't in
season cost nothing beyond the small loader — their modules are imported
lazily.

## Effect windows

A window is a pair of `[month, day]` values. The start is inclusive and the end
is exclusive, so `[10, 15]` to `[11, 1]` covers October 15 through October 31
and stops before November 1. Windows where the end comes before the start wrap
across the new year (useful for winter holidays).

## Current effects

### Halloween (`halloween`)

Window: October 15 – November 1.

Ten percent of the letters in blog post titles and article headings are chosen
at random, with at least one letter per heading when density is above zero
and the letter cap allows it. Each heading starts with a visible drip and repeats it every 6.8–9.6 seconds.
Each chosen letter flushes blood red, stretches a drip downward, releases a
falling droplet, then fades back to normal once the droplet has separated —
and then loops the whole sequence on its own randomised cycle, offset by a
random phase, so drips ripple across the page continuously instead of firing
together. Each choice is wrapped once in a `<span>` and driven entirely by
infinite CSS animations, so there are no timers to manage.

The drip fills the first half of each letter's loop; the rest is a lull at
the letter's normal colour. Body text, code blocks, stat blocks, images,
sidenotes and headings on other pages are left alone, and the effect is skipped entirely for
visitors who prefer reduced motion.

Its settings (defaults in `static/js/seasonal/halloween-blood.js`):

| Setting       | Default | Meaning                                             |
| ------------- | ------- | --------------------------------------------------- |
| `density`     | `0.1`   | Share of eligible letters chosen (`0.1` = 10%).      |
| `maxLetters`  | `600`   | Safety cap on how many letters are chosen.           |
| `minDuration` | `3.4`   | Shortest drip, in seconds; the full loop is 2× this. |
| `maxDuration` | `4.8`   | Longest drip, in seconds; the full loop is 2× this.  |
| `minWidth`    | `1.2`   | Narrowest drip trail, in pixels.                     |
| `maxWidth`    | `2.8`   | Widest drip trail, in pixels.                        |
| `minLength`   | `8`     | Shortest drip trail, in pixels.                      |
| `maxLength`   | `20`    | Longest drip trail, in pixels.                       |
| `minDrop`     | `2.5`   | Smallest detached droplet, in pixels.                |
| `maxDrop`     | `4.5`   | Largest detached droplet, in pixels.                 |
| `minFall`     | `14`    | Shortest droplet fall, in pixels.                    |
| `maxFall`     | `30`    | Longest droplet fall, in pixels.                     |
| `seed`        | page    | RNG seed; defaults to page path plus today's date.   |

### Snow (`snow`)

From November 28 through February 28, small flakes drift behind the text in
both light and dark mode. A light breeze carries the flakes sideways,
occasionally easing or changing direction. The dates use the visitor's local time. Visitors
who prefer reduced motion see the usual background. Preview the effect on
any page with `?seasonal=snow`.

## Configuring an effect

Override settings for the whole site by defining `window.seasonalEffects`
before the loader runs, keyed by effect id:

```js
window.seasonalEffects = {
  halloween: { density: 0.8 },
};
```

Or override from the URL — handy for previews and tests. The main switches:

| Query parameter        | Effect                                            |
| ---------------------- | ------------------------------------------------- |
| `?seasonal=halloween`  | Force a single effect on regardless of the date.  |
| `?seasonal=off`        | Disable all effects.                              |
| `?seasonal=auto`       | Normal date-based behaviour (the default).        |

Any numeric setting can also be overridden by prefixing its name with
`seasonal` and camel-casing it, so `density` becomes `?seasonalDensity=0.1`,
`maxDrips` becomes `?seasonalMaxDrips=3`, and so on. Because the seed comes from
the page path by default, `?seasonalSeed=12345` is useful for getting the same
drip sequence repeatedly.

## Adding a new effect

1. Add an entry to `EFFECTS` in `static/js/seasonal/index.js`:

   ```js
   {
     id: "midwinter",
     start: [12, 1],
     end: [1, 6],
     load: () => import("./midwinter-snow.js"),
   }
   ```

2. Create `static/js/seasonal/midwinter-snow.js` exporting a default function
   that takes a settings object. Give it its own defaults. If it needs styles,
   load a sibling CSS file with `new URL("./midwinter-snow.css", import.meta.url)`.

No template changes are needed.

## Randomness

Effects use [`@ironarachne/rng`](https://github.com/ironarachne/rng), a seeded
random number generator, so their output is reproducible. The Halloween effect
seeds an `RNG` from the page path and the current date, which means a given
article picks the same letters, with the same timings, on every visit while
still varying from page to page.

## Vendoring

`@ironarachne/rng` is an ESM package with no bundler in this project, and
Netlify runs only `zola build`, so its dist files are committed under
`static/js/vendor/ironarachne-rng/`. Refresh them after upgrading the
dependency with:

```bash
npm run vendor:rng
```
