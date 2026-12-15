# The illustrated field guide

The homepage lives in `templates/index.html`. Each building on the island has
a normal link over it. The labels and click targets are positioned in
`static/main.css`. On small screens each link covers a fifth of the map and
the label below it. Keep the buildings aligned between editions.

The browser chooses the daylight or night illustration according to the
reader's color scheme. The two WebP widths are 1086 and 2172 pixels.
The portrait in `static/field-guide/ben.webp` is a local copy of the existing
[homepage photo](https://files.benovermyer.com/images/2025-07-19-me.webp).

## Changing the details

- Edit the twenty destinations in `templates/navigation.html` to change what
  the die can roll. Zola resolves their Markdown paths during the build.
  The die skips the current page. Without scripts it leads to the blog.
- The homepage ornaments follow the reader's local calendar. Preview them
  with `?seasonal=spring`, `?seasonal=summer`, `?seasonal=autumn`, or
  `?seasonal=winter`. These switches select just the ornament. See
  [seasonal effects](seasonal-effects.md) for snow and Halloween previews.
- The masthead moon estimates the phase with a mean lunar month. The
  screenshot tests fix the date so it stays put.
- The bookplate, navigation marks, cats, seasonal decorations and lost
  adventurer are SVGs in `static/field-guide/`. The little visitor on some
  page headings depends on the path length so it keeps coming back to
  the same pages.

## Illustration prompts

Both island illustrations used the built-in image generation tool. The
night scene used the daylight image as its editing reference.

### Daylight

`static/field-guide/island.webp` and `static/field-guide/island-small.webp`

> Create a very wide 3:1 panoramic pen-and-watercolor illustration for the inside of a whimsical fantasy field guide. A landscape vignette on clean plain ivory paper. The artwork is a beautiful old hand-drawn fantasy MAP in oblique bird's eye view, windswept North Atlantic coastal island inspired by Newfoundland. A winding russet dotted footpath connects exactly FIVE separate, clearly identifiable, prominent little architectural landmarks, roughly evenly spaced across the full width from left to right, with small breathing spaces of parchment below each for labels I will add myself later. From LEFT to RIGHT: (1) a solitary tall crooked writer's stone tower with a pointy dark teal roof by the sea at x=10%, (2) a busy rustic red-roofed workshop with a huge waterwheel in a valley lower down at x=30%, (3) a monastery with attached domed library and a brass telescope peeking out, high on a rocky hill in the middle at x=50%, (4) a little medieval walled castle flying striking scarlet pennants at x=70%, (5) a cozy thatched cottage with chimney smoke and a vegetable garden at x=90%. Stagger the landmarks high, low, high, low, high. Fill spaces with detailed little forests of firs and round trees, several lightly shaded mountain peaks in the background, a tiny arched bridge, meadow, little blue rivulets, tiny sailing ship, birds. Scalloped coastline and pale turquoise waves in the foreground. Very fine confident warm sepia ink etching with delicate hatching, jewel-like washes of mossy green, peacock teal, old gold, and terracotta on cream, appealing storybook shapes, vintage illustrated book quality. Very horizontal, floating on pale ivory. The edges dissolve naturally into pure blank paper on all four edges like a hand-inked book ornament. No horizon or sky, absolutely NO TEXT, letters, numbers, labels, banners with writing, scrolls, boxes, compass, cartouches, border, or frame. Entire composition fits in the canvas.

### Night

`static/field-guide/island-night.webp` and `static/field-guide/island-night-small.webp`

> Create the night version of this illustrated island. Preserve the exact same layout, width and height 3:1 aspect ratio, all object positions and architectural details, including the boat, dotted path and bridge, as these are used for navigation. Change only time of day, light, and paper color. A starlit deep blue night, glowing amber window lights, silver-blue rim lighting on mountains, emerald pine shadows, glints on water, rich luminous golden ochre and warm red details. Keep the delicate ink hatching and storybook painted style and high legibility. Render all blank paper surrounding the island in uniform very deep navy #101e31 with a few tiny golden stars above. Water and rocks fade into this navy at the edges. No moon, no text, no border, no new elements.
