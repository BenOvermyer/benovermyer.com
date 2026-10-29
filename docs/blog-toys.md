# Interactive blog toys

Shared styles live in `static/blog-toys.css`. To load them for a post, add:

```toml
[extra]
interactive_toys = true
```

This also loads `static/js/blog-toys.js`, which adds slider tick marks from each
input's `min`, `max`, and `step` attributes. Each mark represents a selectable
value, including the endpoints when they land on a step. The scale is inset by
half the 12px thumb width so ticks align with the thumb's center at every value
and viewport size. Keep both browser thumb rules and the scale inset in sync if
changing the thumb size. Continuous (`step="any"`) ranges and ranges with more
than 1,000 intervals have no marks.

Use these classes in a component or HTML markup:

- `blog-toy`: outer figure, frame, and responsive container.
- `toy-viewport`: visualization (such as a canvas).
- `toy-panel`: fieldset with a descriptive legend; compact monospace type at 80% of the surrounding text size.
- `toy-controls`: two-column control grid that becomes one column in narrow containers.
- `toy-field`: label wrapping a number input or slider, optionally with an output readout.
- `toy-toggle`: label wrapping a checkbox.
- `toy-status`: optional text readout below the panel.

Buttons, numeric inputs, sliders, checkboxes, and outputs inside `toy-panel` share
the instrument styling. It uses the site's existing color variables and follows
light and dark mode. Keep styles in the shared stylesheet, and keep behavior in
the toy's own JavaScript. Maintain visible labels, explicit `for`/`id` pairs for
labels containing outputs, and native input semantics for keyboard support.

`templates/components/noise_toy.html` is a complete example. Its `noise-*` classes
and data attributes belong to that toy's JavaScript; they are not style hooks for
new toys. Add visualization-specific styles in a separate stylesheet if needed.
