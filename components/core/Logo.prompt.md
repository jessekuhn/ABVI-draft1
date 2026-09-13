Renders one of the four approved ABV logo files — never re-typeset or redraw the mark.

```jsx
<Logo variant="emblem" tone="dark" height={96} href="/" assetBase="../../assets" />
<Logo variant="wordmark" tone="light" height={34} assetBase="../../assets" />
```

Rules from the CI sheet: emblem is the default on light backgrounds when there is enough room; wordmark is the alternative when space is tight; the `tone="light"` (white) files are for dark backgrounds only. Set `assetBase` to the relative path of `assets/` from the consuming page.
