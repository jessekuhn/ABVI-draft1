Renders a Lucide glyph in the current text colour. Use for every icon — do not paste inline SVG or emoji.

```jsx
<Icon name="calendar-days" size={20} />
<Icon name="arrow-right" size={16} style={{ color: "var(--accent)" }} />
```

Loads from `cdn.jsdelivr.net/npm/lucide-static@0.475.0` and is tinted with `currentColor`, so it inherits the surrounding text colour automatically. Lucide is a substitution, not a brand asset — see the ICONOGRAPHY section of readme.md.
