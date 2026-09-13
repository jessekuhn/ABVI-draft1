The default content container — events, people, partners, stat blocks.

```jsx
<Card eyebrow="Fachvortrag" title="The anatomy of the low-risk anomaly" footer={<Button size="sm">Anmelden</Button>}>
  <p>SoWi, Hörsaal 1 · 13.12., 18:30 Uhr</p>
</Card>
<Card variant="deep" corner padding="lg">…</Card>
```

`variant="dark"`/`"deep"` automatically switch the contained tokens to `.on-dark`, so nested Buttons and links recolour themselves. Use `corner` sparingly — one panel per screen — it is the CI sheet's single-large-corner motif.
