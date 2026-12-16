# The illustrated field guide

The homepage lives in `templates/index.html`. Each building on the island has
a normal link over it. The labels and click targets are positioned in
`static/main.css`. On small screens each link covers a fifth of the map and
the label below it.

Edit the map in `static/field-guide/island.svg`. Each landmark is a group
with its origin at the base of the building. The left edges of the link
areas and the space below them are percentages of the 1000 × 300 drawing.
Leave room for the labels under each building. The SVG changes ink colors
and swaps gulls for constellations in dark mode. It hides the fine hatching
at small sizes.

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
